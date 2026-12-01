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
router.use(authMiddleware);

router.get("/listings", listOffers);
router.post("/listings", createOffer);
router.get("/listings/mine", listMyOffers);
router.patch("/listings/:id", updateMarketplaceListing);
router.delete("/listings/:id", deleteMarketplaceListing);
router.get("/listings/:id", getOffer);
router.get("/requirements", listNeeds);
router.post("/requirements", createNeed);
router.get("/requirements/mine", listMyNeeds);
router.get("/requirements/:id", getNeed);
router.patch("/requirements/:id", updateRequirement);
router.delete("/requirements/:id", deleteRequirement);
router.get("/matches", getMatches);
router.post("/exchanges", createProposal);
router.get("/exchanges", listProposals);
router.delete("/exchanges/:id", deleteProposal);
router.patch("/exchanges/:id/status", updateProposalStatus);
router.post("/exchanges/:id/counter", counterProposal);
router.get("/profile", getProfile);
router.get("/profile/:userId", getProfileById);
router.put("/profile", updateProfile);

export default router;
