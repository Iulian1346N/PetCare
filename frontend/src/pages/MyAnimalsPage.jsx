import { useEffect, useState } from "react";
import { useTheme } from "../ThemeContext.jsx";
import styles from "./MyAnimalsPage.module.css";

const STORAGE_KEY = "petcare_my_animals";

const SPECIE_OPTIONS = [
  { value: "Câine", avatar: "🐕" },
  { value: "Pisică", avatar: "🐈" },
  { value: "Iepure", avatar: "🐰" },
  { value: "Pasăre", avatar: "🐦" },
  { value: "Hamster", avatar: "🐹" },
  {value:"broască țestoasă", avatar: "🐢"},
  {value:"Pește", avatar: "🐟"},
  { value: "Altul", avatar: "🐾" },
];

const ALLOWED_EMOJIS = new Set(["🐶", "🐕", "🐱", "🐈", "🐰", "🐦", "🐹", "🐾"]);

function getAvatarForSpecie(specie) {
  const clean = String(specie || "").toLowerCase().trim();
  if (clean === "câine" || clean === "caine") return "🐕";
  if (clean === "pisică" || clean === "pisica") return "🐈";
  if (clean === "iepure") return "🐰";
  if (clean === "pasăre" || clean === "pasare") return "🐦";
  if (clean === "hamster") return "🐹";
  if(clean==="broască țestoasă") return "🐢"
  if(clean==="pește") return "🐟"
  return "🐾";
}

function resolveAnimalEmoji(animal) {
  if (animal?.avatar && ALLOWED_EMOJIS.has(animal.avatar)) {
    return animal.avatar;
  }
  return getAvatarForSpecie(animal?.specie);
}

function loadInitialAnimals() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function MyAnimalsPage() {
  const { theme, toggleTheme } = useTheme();
  const [animals, setAnimals] = useState(() => loadInitialAnimals());

  const [nume, setNume] = useState("");
  const [specie, setSpecie] = useState("Câine");
  const [rasa, setRasa] = useState("");
  const [varsta, setVarsta] = useState("");
  const [notite, setNotite] = useState("");
  const [formError, setFormError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    nume: "",
    specie: "Câine",
    rasa: "",
    varsta: "",
    notite: "",
  });
  const [editError, setEditError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
      window.dispatchEvent(new Event("storage"));
    } catch {
      // ignorăm erorile de storage
    }
  }, [animals]);

  function handleAddAnimal(e) {
    e.preventDefault();
    if (!nume.trim()) {
      setFormError("Numele animalului este obligatoriu.");
      return;
    }

    const nou = {
      id: Date.now().toString(),
      nume: nume.trim(),
      specie,
      avatar: getAvatarForSpecie(specie),
      rasa: rasa.trim() || "Nespecificată",
      varsta: varsta.trim(),
      notite: notite.trim(),
    };

    setAnimals((prev) => [...prev, nou]);
    setNume("");
    setSpecie("Câine");
    setRasa("");
    setVarsta("");
    setNotite("");
    setFormError("");
  }

  function handleStartEdit(animal) {
    setEditingId(animal.id);
    setEditForm({
      nume: animal.nume ?? "",
      specie: animal.specie ?? "Câine",
      rasa: animal.rasa === "Nespecificată" ? "" : (animal.rasa ?? ""),
      varsta: animal.varsta ?? "",
      notite: animal.notite ?? animal.detalii ?? "",
    });
    setEditError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditError("");
  }

  function handleSaveEdit(e, id) {
    e.preventDefault();
    if (!editForm.nume.trim()) {
      setEditError("Numele este obligatoriu.");
      return;
    }

    setAnimals((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const specieChanged = item.specie !== editForm.specie;
        const nextAvatar = specieChanged
          ? getAvatarForSpecie(editForm.specie)
          : resolveAnimalEmoji(item);

        return {
          ...item,
          nume: editForm.nume.trim(),
          specie: editForm.specie,
          avatar: nextAvatar,
          rasa: editForm.rasa.trim() || "Nespecificată",
          varsta: editForm.varsta.trim(),
          notite: editForm.notite.trim(),
        };
      })
    );

    setEditingId(null);
    setEditError("");
  }

  function handleDeleteAnimal(id) {
    if (editingId === id) {
      setEditingId(null);
    }
    setAnimals((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className={styles.pageContainer}>
      <aside className={styles.sidebar}>
        <button
          type="button"
          onClick={toggleTheme}
          className={styles.themeBtn}
          data-testid="theme-toggle"
        >
          {theme === "dark" ? "☀️ Mod luminos" : "🌙 Mod întunecat"}
        </button>

        <div className={styles.brandBox}>
          <h1 className={styles.brandTitle}>Animalele mele</h1>
          <p className={styles.brandSub}>Adaugă și administrează profilul fiecărui animal</p>
        </div>

        <form className={styles.formCard} onSubmit={handleAddAnimal}>
          <h2 className={styles.formTitle}>+ Adaugă animal nou</h2>

          <label className={styles.fieldLabel}>
            Nume *
            <input
              type="text"
              value={nume}
              onChange={(e) => setNume(e.target.value)}
              placeholder="Ex: Oscar"
              className={styles.inputField}
            />
          </label>

          <label className={styles.fieldLabel}>
            Specie
            <select
              value={specie}
              onChange={(e) => setSpecie(e.target.value)}
              className={styles.selectField}
            >
              {SPECIE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.value}
                </option>
              ))}
            </select>
          </label>

          <div className={styles.rowFields}>
            <label className={styles.fieldLabel}>
              Rasă
              <input
                type="text"
                value={rasa}
                onChange={(e) => setRasa(e.target.value)}
                placeholder="Ex: Labrador"
                className={styles.inputField}
              />
            </label>

            <label className={styles.fieldLabel}>
              Vârstă
              <input
                type="text"
                value={varsta}
                onChange={(e) => setVarsta(e.target.value)}
                placeholder="Ex: 2 ani"
                className={styles.inputField}
              />
            </label>
          </div>

          <label className={styles.fieldLabel}>
            Notițe & Sănătate
            <textarea
              rows={3}
              value={notite}
              onChange={(e) => setNotite(e.target.value)}
              placeholder="Alergii, tratamente, carnet sănătate..."
              className={styles.textareaField}
            />
          </label>

          {formError && <p className={styles.errorText}>{formError}</p>}

          <button type="submit" className={styles.submitBtn}>
            Salvează animalul
          </button>
        </form>
      </aside>

      <main className={styles.contentArea}>
        <div className={styles.contentHeader}>
          <h2>Profilurile animalelor</h2>
          <span className={styles.badgeCount}>{animals.length} animale</span>
        </div>

        {animals.length === 0 ? (
          <p className={styles.emptyNotice}>
            Nu ai adăugat încă niciun animal. Folosește formularul din stânga pentru a crea un profil.
          </p>
        ) : (
          <div className={styles.cardsGrid}>
            {animals.map((animal) => {
              const isEditing = editingId === animal.id;
              const avatar = resolveAnimalEmoji(animal);
              const textNotite = animal.notite ?? animal.detalii ?? "";

              if (isEditing) {
                return (
                  <article key={animal.id} className={styles.animalCard}>
                    <form
                      className={styles.editForm}
                      onSubmit={(e) => handleSaveEdit(e, animal.id)}
                    >
                      <label className={styles.cardFieldLabel}>
                        Nume *
                        <input
                          type="text"
                          value={editForm.nume}
                          onChange={(e) =>
                            setEditForm((prev) => ({ ...prev, nume: e.target.value }))
                          }
                          className={styles.cardInput}
                        />
                      </label>

                      <div className={styles.cardRow}>
                        <label className={styles.cardFieldLabel}>
                          Specie
                          <select
                            value={editForm.specie}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, specie: e.target.value }))
                            }
                            className={styles.cardSelect}
                          >
                            {SPECIE_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.value}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className={styles.cardFieldLabel}>
                          Vârstă
                          <input
                            type="text"
                            value={editForm.varsta}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, varsta: e.target.value }))
                            }
                            placeholder="Ex: 3 ani"
                            className={styles.cardInput}
                          />
                        </label>
                      </div>

                      <label className={styles.cardFieldLabel}>
                        Rasă
                        <input
                          type="text"
                          value={editForm.rasa}
                          onChange={(e) =>
                            setEditForm((prev) => ({ ...prev, rasa: e.target.value }))
                          }
                          placeholder="Nespecificată"
                          className={styles.cardInput}
                        />
                      </label>

                      <label className={styles.cardFieldLabel}>
                        Notițe & Sănătate
                        <textarea
                          rows={3}
                          value={editForm.notite}
                          onChange={(e) =>
                            setEditForm((prev) => ({ ...prev, notite: e.target.value }))
                          }
                          className={styles.cardTextarea}
                        />
                      </label>

                      {editError && <p className={styles.cardError}>{editError}</p>}

                      <div className={styles.cardActions}>
                        <button type="submit" className={styles.saveCardBtn}>
                          Salvează
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          className={styles.cancelCardBtn}
                        >
                          Anulează
                        </button>
                      </div>
                    </form>
                  </article>
                );
              }

              return (
                <article key={animal.id} className={styles.animalCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.avatarWrap}>{avatar}</div>
                    <div className={styles.headerInfo}>
                      <h3 className={styles.animalName}>{animal.nume}</h3>
                      <div className={styles.tagsRow}>
                        {animal.specie && (
                          <span className={styles.speciesPill}>
                            {animal.specie.toUpperCase()}
                          </span>
                        )}
                        {animal.rasa && (
                          <span className={styles.metaTag}>{animal.rasa}</span>
                        )}
                      </div>
                      {animal.varsta && (
                        <div className={styles.tagsRow}>
                          <span className={styles.agePill}>{animal.varsta}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {textNotite && <p className={styles.notesText}>{textNotite}</p>}

                  <div className={styles.cardFooter}>
                    <button
                      type="button"
                      onClick={() => handleStartEdit(animal)}
                      className={styles.editCardBtn}
                    >
                      Editează
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAnimal(animal.id)}
                      className={styles.deleteCardBtn}
                    >
                      Șterge animal
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}