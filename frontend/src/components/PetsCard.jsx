import { useState } from "react";
import { Link } from "react-router-dom";
import { DETALII_IMPLICITE } from "../constants.js";
import styles from "./PetsCard.module.css";

const URGENTA_CONFIG = {
  urgenta: {
    label: "Urgentă",
    badgeClass: styles.urgentHigh,
    cardClass: styles.cardUrgent,
  },
  medie: {
    label: "Urgență medie",
    badgeClass: styles.urgentMedium,
    cardClass: styles.cardMedium,
  },
  scazuta: {
    label: "Urgență scăzută",
    badgeClass: styles.urgentLow,
    cardClass: styles.cardLow,
  },
};

const STORAGE_KEYS = ["petcare_my_animals", "myAnimals", "my_animals", "animaleleMele"];

function loadAnimalsFromStorage() {
  for (const key of STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.nume) {
        return parsed.map((item, idx) => ({
          id: String(item.id ?? `${key}-${idx}`),
          nume: item.nume,
          avatar: item.avatar || item.emoji || "🐾",
        }));
      }
    } catch {
      // ignorăm
    }
  }
  return [];
}

function normalizeUrgenta(valoare) {
  const clean = String(valoare || "medie").toLowerCase().trim();
  if (clean === "urgenta" || clean === "urgentă" || clean === "ridicata" || clean === "ridicată") {
    return "urgenta";
  }
  if (clean === "scazuta" || clean === "scăzută") {
    return "scazuta";
  }
  return "medie";
}

export default function PetsCard({ animal, onToggle, onUpdate, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [titlu, setTitlu] = useState(animal?.titlu ?? "");
  const [eticheta, setEticheta] = useState(
    animal?.eticheta ?? animal?.categorie ?? "veterinar"
  );
  const [urgenta, setUrgenta] = useState(normalizeUrgenta(animal?.urgenta));
  const [animalId, setAnimalId] = useState(animal?.animalId ? String(animal.animalId) : "");
  const [detalii, setDetalii] = useState(animal?.detalii ?? "");
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");

  if (!animal) {
    return null;
  }

  const animaleLista = loadAnimalsFromStorage();
  const etichetaAfisata = animal.eticheta || animal.categorie || "General";
  const textDetalii = animal.detalii?.trim() || DETALII_IMPLICITE;
  const nivelUrgenta = normalizeUrgenta(animal.urgenta);
  const infoUrgenta = URGENTA_CONFIG[nivelUrgenta];

  const animalPotrivit = animaleLista.find((a) => String(a.id) === String(animal.animalId));
  const numeAnimalAfisat = animal.animalNume || animalPotrivit?.nume || "";
  const avatarAnimalAfisat = animal.animalAvatar || animalPotrivit?.avatar || "🐾";

  function handleStartEdit() {
    setTitlu(animal.titlu ?? "");
    setEticheta(animal.eticheta ?? animal.categorie ?? "veterinar");
    setUrgenta(normalizeUrgenta(animal.urgenta));
    setAnimalId(animal.animalId ? String(animal.animalId) : "");
    setDetalii(animal.detalii ?? "");
    setEditError("");
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setTitlu(animal.titlu ?? "");
    setEticheta(animal.eticheta ?? animal.categorie ?? "veterinar");
    setUrgenta(normalizeUrgenta(animal.urgenta));
    setAnimalId(animal.animalId ? String(animal.animalId) : "");
    setDetalii(animal.detalii ?? "");
    setEditError("");
    setIsEditing(false);
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!titlu.trim()) {
      setEditError("Titlul este obligatoriu.");
      return;
    }

    const ales = animaleLista.find((a) => String(a.id) === String(animalId));

    setSaving(true);
    setEditError("");

    try {
      if (onUpdate) {
        await onUpdate(animal.id, {
          titlu: titlu.trim(),
          eticheta: eticheta.trim(),
          urgenta,
          animalId: ales ? ales.id : null,
          animalNume: ales ? ales.nume : "",
          animalAvatar: ales ? ales.avatar : "",
          detalii: detalii.trim(),
        });
      }
      setIsEditing(false);
    } catch (err) {
      setEditError(err.message || "Nu s-a putut actualiza activitatea.");
    } finally {
      setSaving(false);
    }
  }

  if (isEditing) {
    return (
      <li
        className={`${styles.card} ${styles.editingCard} ${infoUrgenta.cardClass}`}
        data-testid="item"
        data-id={animal.id}
      >
        <form className={styles.editForm} onSubmit={handleSaveEdit}>
          <div className={styles.editFields}>
            <input
              type="text"
              value={titlu}
              onChange={(e) => setTitlu(e.target.value)}
              placeholder="Titlu activitate"
              className={styles.editInput}
              aria-label="Titlu activitate"
              disabled={saving}
            />

            <select
              value={animalId}
              onChange={(e) => setAnimalId(e.target.value)}
              className={styles.editSelect}
              aria-label="Animal asociat"
              disabled={saving}
            >
              <option value="">Fără animal asociat</option>
              {animaleLista.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.avatar} {item.nume}
                </option>
              ))}
            </select>

            <select
              value={eticheta}
              onChange={(e) => setEticheta(e.target.value)}
              className={styles.editSelect}
              aria-label="Etichetă activitate"
              disabled={saving}
            >
              <option value="veterinar">Veterinar</option>
              <option value="alimentatie">Alimentație</option>
              <option value="igiena">Igienă</option>
            </select>

            <select
              value={urgenta}
              onChange={(e) => setUrgenta(e.target.value)}
              className={styles.editSelect}
              aria-label="Grad de urgență"
              disabled={saving}
            >
              <option value="scazuta">Urgență scăzută</option>
              <option value="medie">Urgență medie</option>
              <option value="urgenta">Urgentă</option>
            </select>
          </div>

          <input
            type="text"
            value={detalii}
            onChange={(e) => setDetalii(e.target.value)}
            placeholder="Detalii (opțional)"
            className={styles.editInput}
            aria-label="Detalii activitate"
            disabled={saving}
          />

          {editError && <p className={styles.editError}>{editError}</p>}

          <div className={styles.actions}>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              {saving ? "Se salvează..." : "Salvează"}
            </button>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={handleCancelEdit}
              disabled={saving}
            >
              Anulează
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li
      className={`${styles.card} ${infoUrgenta.cardClass} ${animal.gata ? styles.done : ""}`}
      data-testid="item"
      data-id={animal.id}
      data-urgency={nivelUrgenta}
    >
      <div className={styles.left}>
        <input
          type="checkbox"
          checked={Boolean(animal.gata)}
          onChange={() => onToggle(animal.id)}
          className={styles.checkbox}
          aria-label={`Marchează ${animal.titlu}`}
          data-testid="item-toggle"
        />

        <div className={styles.content}>
          <div className={styles.titleRow}>
            <Link
              to={`/animale/${animal.id}`}
              className={styles.title}
              data-testid="item-link"
            >
              {animal.titlu}
            </Link>

            {numeAnimalAfisat && (
              <span className={styles.petChip} data-testid="pet-chip">
                <span className={styles.petAvatar}>{avatarAnimalAfisat}</span>
                <span>{numeAnimalAfisat}</span>
              </span>
            )}
          </div>

          <div className={styles.metaRow}>
            <span className="badge" data-testid="badge-categorie">
              {etichetaAfisata}
            </span>

            <span
              className={`${styles.urgencyBadge} ${infoUrgenta.badgeClass}`}
              data-testid="badge-urgenta"
            >
              {infoUrgenta.label}
            </span>

            <button
              type="button"
              className={styles.detailsToggle}
              onClick={() => setShowDetails((prev) => !prev)}
              data-testid="toggle-detalii"
            >
              {showDetails ? "Ascunde detalii" : "Vezi detalii"}
            </button>
          </div>

          {showDetails && (
            <p className={styles.detailsNote} data-testid="card-detalii">
              {textDetalii}
            </p>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.editBtn}
          onClick={handleStartEdit}
          aria-label={`Editează ${animal.titlu}`}
          data-testid="item-edit"
        >
          Edit
        </button>

        <button
          type="button"
          className="btn-danger"
          onClick={() => onDelete(animal.id)}
          aria-label={`Șterge ${animal.titlu}`}
          data-testid="item-delete"
        >
          Șterge
        </button>
      </div>
    </li>
  );
}