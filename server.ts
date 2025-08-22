import express, { Request, Response } from "express";
import cors from "cors";
import talentProfilesRouter from "./api/talent-profiles/route-express";

const app = express();
const PORT = process.env.PORT || 5500;

app.use(cors());
app.use(express.json());

// Mount your API routes
app.use("/api/talent-profiles", talentProfilesRouter);

app.get("/", (_req: Request, res: Response) => {
  res.send("Backend API is running!");
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
