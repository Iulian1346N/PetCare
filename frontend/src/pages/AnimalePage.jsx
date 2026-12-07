import { useEffect, useMemo, useState } from "react";
import PetsList from "../components/PetsList.jsx";
import PetsForm from "../components/PetsForm.jsx";
import { useTheme } from "../ThemeContext.jsx";
import {
  createAnimal,
  deleteAnimal,
  fetchAnimale,
  updateAnimal,
} from "../api.js";
import styles from "./AnimalePage.module.css";

const URGENTE_NIVELURI = ["urgenta", "medie", "scazuta"];
const URGENTA_RANK = {
  urgenta: 0,
  medie: 1,
  scazuta: 2,
};

const FILTRE_URGENTA = [
  { key: "urgenta", label: "🔴 Urgentă" },
  { key: "medie", label: "🟠 Urgență medie" },
  { key: "scazuta", label: "🟢 Urgență scăzută" },
];

function getUrgentaValue(item) {
  const raw = String(item?.urgenta ?? "medie").toLowerCase().trim();
  if (raw === "urgenta" || raw === "urgentă" || raw === "ridicata" || raw === "ridicată") {
    return "urgenta";
  }
  if (raw === "scazuta" || raw === "scăzută") {
    return "scazuta";
  }
  return "medie";
}

export default function AnimalePage() {
  const [animale, setAnimale] = useState([]);
  const [selectedUrgente, setSelectedUrgente] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const data = await fetchAnimale();
        if (!ignore) {
          setAnimale(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  function handleSelectAll() {
    setSelectedUrgente([]);
  }

  function handleToggleUrgenta(nivel) {
    setSelectedUrgente((prev) => {
      const exists = prev.includes(nivel);
      const next = exists ? prev.filter((item) => item !== nivel) : [...prev, nivel];

      const hasAllThree = URGENTE_NIVELURI.every((u) => next.includes(u));
      if (hasAllThree || next.length === 0) {
        return [];
      }

      return next;
    });
  }

  async function handleAdd(animal) {
    const creat = await createAnimal(animal);
    setAnimale((prev) => [...prev, creat]);
  }

  async function handleUpdate(id, patch) {
    const actualizat = await updateAnimal(id, patch);
    setAnimale((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    return actualizat;
  }

  async function handleToggle(id) {
    const animal = animale.find((t) => t.id === id);
    if (!animal) return;
    try {
      const actualizat = await updateAnimal(id, { gata: !animal.gata });
      setAnimale((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteAnimal(id);
      setAnimale((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const isAllSelected = selectedUrgente.length === 0;

  const animaleVizibile = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtrate = animale.filter((item) => {
      const matchesUrgenta =
        isAllSelected || selectedUrgente.includes(getUrgentaValue(item));
      if (!matchesUrgenta) return false;

      if (!q) return true;
      const titlu = String(item.titlu ?? "").toLowerCase();
      const detalii = String(item.detalii ?? "").toLowerCase();
      const animalNume = String(item.animalNume ?? "").toLowerCase();
      const eticheta = String(item.eticheta ?? item.categorie ?? "").toLowerCase();

      return (
        titlu.includes(q) ||
        detalii.includes(q) ||
        animalNume.includes(q) ||
        eticheta.includes(q)
      );
    });

    const copiate = [...filtrate];

    if (sortBy === "urgenta") {
      copiate.sort(
        (a, b) =>
          (URGENTA_RANK[getUrgentaValue(a)] ?? 1) -
          (URGENTA_RANK[getUrgentaValue(b)] ?? 1)
      );
    } else if (sortBy === "status") {
      copiate.sort((a, b) => Number(Boolean(a.gata)) - Number(Boolean(b.gata)));
    } else if (sortBy === "alfabetic") {
      copiate.sort((a, b) =>
        String(a.titlu ?? "").localeCompare(String(b.titlu ?? ""), "ro", {
          sensitivity: "base",
        })
      );
    }

    return copiate;
  }, [animale, isAllSelected, selectedUrgente, searchQuery, sortBy]);

  const active = animale.filter((t) => !t.gata).length;
  const doneCount = animale.filter((t) => t.gata).length;

  return (
    <div className={styles.dashboardLayout}>
      <aside className={styles.sidebar}>
        <button
          type="button"
          onClick={toggleTheme}
          className={styles.themeBtn}
          data-testid="theme-toggle"
        >
          {theme === "dark" ? "☀️ Mod luminos" : "🌙 Mod întunecat"}
        </button>

        <div className={styles.logoRow}>
          <img src="/logo.png" alt="PetCare Logo" className={styles.logoImg} />
          <div>
            <h1 className={styles.brandName}>PetCare</h1>
            <p className={styles.brandSub}>Managementul îngrijirii animalelor</p>
          </div>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statItem}>
            <span>Total</span>
            <strong>{animale.length}</strong>
          </div>
          <div className={styles.statItem}>
            <span>Active</span>
            <strong className={styles.textActive}>{active}</strong>
          </div>
          <div className={styles.statItem}>
            <span>Finalizate</span>
            <strong className={styles.textDone}>{doneCount}</strong>
          </div>
        </div>

        <div className={styles.formBox}>
          <h2 className={styles.formTitle}>Adaugă activitate</h2>
          <PetsForm onAdd={handleAdd} />
        </div>

        <div className={styles.pugWrap}>
          <div className={styles.pugFrame} title="Nyan Pug!">
            <img src="/pug-nyan.gif" alt="Pug Nyan" className={styles.pugImg} />
          </div>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <div className={styles.contentHeader}>
          <h2>Activități recente</h2>
          <span className={styles.statusPill} data-testid="app-count">
            Sistem activ ({active} active)
          </span>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Caută după titlu, detalii sau animal..."
              className={styles.searchInput}
              aria-label="Caută activități"
              data-testid="search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className={styles.clearSearchBtn}
                aria-label="Șterge căutarea"
              >
                ✕
              </button>
            )}
          </div>

          <label className={styles.sortLabel}>
            <span>Sortează:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.sortSelect}
              aria-label="Sortează activitățile"
              data-testid="sort-select"
            >
              <option value="default">Implicit</option>
              <option value="urgenta">Prioritate / Urgență</option>
              <option value="status">Stare (Active primele)</option>
              <option value="alfabetic">Alfabetic (A–Z)</option>
            </select>
          </label>
        </div>

        <div
          className={styles.filterBar}
          role="group"
          aria-label="Filtrare după grad de urgență"
          data-testid="urgency-filter-bar"
        >
          <button
            type="button"
            onClick={handleSelectAll}
            aria-pressed={isAllSelected}
            className={`${styles.filterBtn} ${isAllSelected ? styles.filterBtnActive : ""}`}
            data-testid="filter-toate"
          >
            <span>Toate</span>
            <span className={styles.filterCount}>{animale.length}</span>
          </button>

          {FILTRE_URGENTA.map((filtru) => {
            const count = animale.filter(
              (t) => getUrgentaValue(t) === filtru.key
            ).length;
            const isSelected = selectedUrgente.includes(filtru.key);

            return (
              <button
                key={filtru.key}
                type="button"
                onClick={() => handleToggleUrgenta(filtru.key)}
                aria-pressed={isSelected}
                className={`${styles.filterBtn} ${isSelected ? styles.filterBtnActive : ""}`}
                data-testid={`filter-${filtru.key}`}
              >
                <span>{filtru.label}</span>
                <span className={styles.filterCount}>{count}</span>
              </button>
            );
          })}
        </div>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && animaleVizibile.length === 0 ? (
          <p className={styles.emptyFilterMsg}>
            Nu s-au găsit activități pentru filtrele sau căutarea curentă.
          </p>
        ) : (
          !loading && (
            <PetsList
              animale={animaleVizibile}
              onToggle={handleToggle}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )
        )}
      </main>
    </div>
  );
}