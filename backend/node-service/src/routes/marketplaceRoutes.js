import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
    createNeed,
    createOffer,
    createProposal,
    counterProposal,
    deleteMarketplaceListing,
    deleteProposal,
    deleteRequirement,
    getMatches,
    getOffer,
    getNeed,
    getProfile,
    getProfileById,
    listMyOffers,
    listMyNeeds,
    listNeeds,
    listOffers,
    listProposals,
    updateProfile,
    updateMarketplaceListing,
    updateRequirement,
    updateProposalStatus
} from "../controllers/marketplaceController.js";

const router = Router();

router.get("/listings", listOffers);
router.post("/listings", authMiddleware, createOffer);
router.get("/listings/mine", authMiddleware, listMyOffers);
router.patch("/listings/:id", authMiddleware, updateMarketplaceListing);
router.delete("/listings/:id", authMiddleware, deleteMarketplaceListing);
router.get("/listings/:id", getOffer);
router.get("/requirements", listNeeds);
router.post("/requirements", authMiddleware, createNeed);
router.get("/requirements/mine", authMiddleware, listMyNeeds);
router.get("/requirements/:id", getNeed);
router.patch("/requirements/:id", authMiddleware, updateRequirement);
router.delete("/requirements/:id", authMiddleware, deleteRequirement);
router.get("/matches", authMiddleware, getMatches);
router.post("/exchanges", authMiddleware, createProposal);
router.get("/exchanges", authMiddleware, listProposals);
router.delete("/exchanges/:id", authMiddleware, deleteProposal);
router.patch("/exchanges/:id/status", authMiddleware, updateProposalStatus);
router.post("/exchanges/:id/counter", authMiddleware, counterProposal);
router.get("/profile", authMiddleware, getProfile);
router.get("/profile/:userId", authMiddleware, getProfileById);
router.put("/profile", authMiddleware, updateProfile);

export default router;
