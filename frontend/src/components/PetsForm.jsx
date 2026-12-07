import { useEffect, useState } from "react";
import styles from "./PetsForm.module.css";

const STORAGE_KEYS = ["petcare_my_animals", "myAnimals", "my_animals", "animaleleMele"];
const SPECIE_AVATAR = {
  "câine": "🐶",
  "caine": "🐶",
  "pisică": "🐱",
  "pisica": "🐱",
  "iepure": "🐰",
  "pasăre": "🐦",
  "pasare": "🐦",
  "hamster": "🐹",
  "broască țestoasă": "🐢",
};

function getAnimalAvatar(animal) {
  if (animal?.avatar) return animal.avatar;
  if (animal?.emoji) return animal.emoji;
  const specieKey = String(animal?.specie ?? "").toLowerCase().trim();
  return SPECIE_AVATAR[specieKey] || "🐾";
}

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
          specie: item.specie ?? "",
          avatar: getAnimalAvatar(item),
        }));
      }
    } catch {
      // ignorăm cheile invalide
    }
  }
  return [];
}

export default function PetsForm({ onAdd }) {
  const [animaleSalvate, setAnimaleSalvate] = useState(() => loadAnimalsFromStorage());
  const [selectedAnimalId, setSelectedAnimalId] = useState("");
  const [titlu, setTitlu] = useState("");
  const [eticheta, setEticheta] = useState("veterinar");
  const [urgenta, setUrgenta] = useState("medie");
  const [detalii, setDetalii] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function syncAnimals() {
      setAnimaleSalvate(loadAnimalsFromStorage());
    }
    window.addEventListener("storage", syncAnimals);
    window.addEventListener("focus", syncAnimals);
    return () => {
      window.removeEventListener("storage", syncAnimals);
      window.removeEventListener("focus", syncAnimals);
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!titlu.trim()) {
      setError("Te rog să introduci un titlu pentru activitate.");
      return;
    }

    const animalAles = animaleSalvate.find((a) => String(a.id) === String(selectedAnimalId));

    setSubmitting(true);
    setError("");

    try {
      await onAdd({
        titlu: titlu.trim(),
        eticheta,
        urgenta,
        detalii: detalii.trim(),
        gata: false,
        animalId: animalAles ? animalAles.id : null,
        animalNume: animalAles ? animalAles.nume : "",
        animalAvatar: animalAles ? animalAles.avatar : "",
      });

      setTitlu("");
      setSelectedAnimalId("");
      setEticheta("veterinar");
      setUrgenta("medie");
      setDetalii("");
    } catch (err) {
      setError(err.message || "Nu s-a putut adăuga activitatea.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid="pets-form">
      <label className={styles.label}>
        Titlu
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Control veterinar Luna"
          className={styles.input}
          disabled={submitting}
          data-testid="input-titlu"
        />
      </label>

      <label className={styles.label}>
        Animal asociat
        <select
          value={selectedAnimalId}
          onChange={(e) => setSelectedAnimalId(e.target.value)}
          className={styles.select}
          disabled={submitting}
          data-testid="select-animal"
        >
          <option value="">Fără animal asociat</option>
          {animaleSalvate.map((animal) => (
            <option key={animal.id} value={animal.id}>
              {animal.avatar} {animal.nume}
              {animal.specie ? ` (${animal.specie})` : ""}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.label}>
        Etichetă
        <select
          value={eticheta}
          onChange={(e) => setEticheta(e.target.value)}
          className={styles.select}
          disabled={submitting}
          data-testid="select-eticheta"
        >
          <option value="veterinar">Veterinar</option>
          <option value="alimentatie">Alimentație</option>
          <option value="igiena">Igienă</option>
        </select>
      </label>

      <label className={styles.label}>
        Grad de urgență
        <select
          value={urgenta}
          onChange={(e) => setUrgenta(e.target.value)}
          className={styles.select}
          disabled={submitting}
          data-testid="select-urgenta"
        >
          <option value="scazuta">Urgență scăzută</option>
          <option value="medie">Urgență medie</option>
          <option value="urgenta">Urgentă</option>
        </select>
      </label>

      <label className={styles.label}>
        Detalii
        <input
          type="text"
          value={detalii}
          onChange={(e) => setDetalii(e.target.value)}
          placeholder="Detalii suplimentare (opțional)"
          className={styles.input}
          disabled={submitting}
          data-testid="input-detalii"
        />
      </label>

      {error && (
        <p className={styles.error} data-testid="form-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={submitting}
        data-testid="submit-btn"
      >
        {submitting ? "Se adaugă..." : "Adaugă"}
      </button>
    </form>
  );
}