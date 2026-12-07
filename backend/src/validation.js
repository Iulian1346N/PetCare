export const ETICHETE = ["veterinar", "alimentatie", "igiena", "sanatate"];
export const URGENTE = ["scazuta", "medie", "urgenta"];
const TITLU_MAX = 100;
const DETALII_MAX = 500;
const NUME_ANIMAL_MAX = 80;
const AVATAR_MAX = 16;

export function valideazaAnimal(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.eticheta !== undefined) {
    const eticheta = body.eticheta ?? ETICHETE[0];
    if (typeof eticheta !== "string" || !ETICHETE.includes(eticheta)) {
      erori.push(`eticheta trebuie să fie una din: ${ETICHETE.join(", ")}`);
    } else {
      date.eticheta = eticheta;
    }
  }

  if (!partial || body.urgenta !== undefined) {
    const urgenta = body.urgenta ?? "medie";
    if (typeof urgenta !== "string" || !URGENTE.includes(urgenta)) {
      erori.push(`urgenta trebuie să fie una din: ${URGENTE.join(", ")}`);
    } else {
      date.urgenta = urgenta;
    }
  }

  if (body.detalii !== undefined) {
    if (body.detalii !== null && typeof body.detalii !== "string") {
      erori.push("detalii trebuie să fie text");
    } else if (typeof body.detalii === "string" && body.detalii.trim().length > DETALII_MAX) {
      erori.push(`detalii are maximum ${DETALII_MAX} de caractere`);
    } else if (typeof body.detalii === "string") {
      date.detalii = body.detalii.trim();
    }
  }

  if (body.gata !== undefined) {
    if (typeof body.gata !== "boolean") {
      erori.push("gata trebuie să fie true sau false");
    } else {
      date.gata = body.gata;
    }
  } else if (!partial) {
    date.gata = false;
  }

  if (body.animalId !== undefined) {
    if (body.animalId === null || body.animalId === "") {
      date.animalId = null;
    } else if (typeof body.animalId === "string" || typeof body.animalId === "number") {
      date.animalId = String(body.animalId);
    } else {
      erori.push("animalId invalid");
    }
  }

  if (body.animalNume !== undefined) {
    if (body.animalNume === null || body.animalNume === "") {
      date.animalNume = "";
    } else if (typeof body.animalNume !== "string") {
      erori.push("animalNume trebuie să fie text");
    } else if (body.animalNume.trim().length > NUME_ANIMAL_MAX) {
      erori.push(`animalNume are maximum ${NUME_ANIMAL_MAX} de caractere`);
    } else {
      date.animalNume = body.animalNume.trim();
    }
  }

  if (body.animalAvatar !== undefined) {
    if (body.animalAvatar === null || body.animalAvatar === "") {
      date.animalAvatar = "";
    } else if (typeof body.animalAvatar !== "string") {
      erori.push("animalAvatar trebuie să fie text");
    } else if (body.animalAvatar.trim().length > AVATAR_MAX) {
      erori.push(`animalAvatar are maximum ${AVATAR_MAX} de caractere`);
    } else {
      date.animalAvatar = body.animalAvatar.trim();
    }
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}