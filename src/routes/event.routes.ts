import { Router } from "express";
import {
  create,
  getList,
  getOne,
  update,
  remove,
} from "../controllers/event.controller";

const router = Router();

//localhost:3000/api/COMSOC/events/1

// /api/events/event1
  router.post("/", create);
router.get("/", getList);

router.get("/:id", getOne);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;
