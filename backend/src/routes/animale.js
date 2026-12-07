import { Router } from "express";
import { parseId, valideazaAnimal } from "../validation.js";

const router = Router();

let animale = [
  {
    id: 1,
    titlu: "Vaccinare antirabică",
    gata: false,
    eticheta: "veterinar",
    urgenta: "urgenta",
    detalii: "Vaccinare antirabică anuală la cabinetul veterinar."
  },
  {
    id: 2,
    titlu: "Cumpărare hrană",
    gata: true,
    eticheta: "alimentatie",
    urgenta: "medie"
  },
  {
    id: 3,
    titlu: "Spălare și tuns blană",
    gata: false,
    eticheta: "igiena",
    urgenta: "scazuta",
    detalii: "Îngrijire blană și igienă generală."
  }
];

let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = animale.findIndex((item) => item.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Activitatea nu există" });
    return -1;
  }

  return index;
}

router.get("/", (req, res) => {
  res.json(animale);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(animale[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaAnimal(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const nou = { id: nextId++, ...date };
  animale.push(nou);
  res.status(201).json(nou);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaAnimal(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  animale[index] = { ...animale[index], ...date };
  res.json(animale[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  animale.splice(index, 1);
  res.status(204).end();
});

export default router;