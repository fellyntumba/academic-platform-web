// ============================================================
// SERVICE : GESTION DES ENCADREURS
// ============================================================

import { apiFetch } from "../../accueils/apiService";

const BASE_URL = "/administration";

// ============================================================
// 1. RÉCUPÉRER LES DOMAINES D'ENCADREMENT
// ============================================================

export const getDomainesEncadrementService = async () => {
  try {
    const response = await apiFetch(
      `${BASE_URL}/domaines-encadrement/get`,
      {
        method: "GET",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Erreur lors de la récupération des domaines d'encadrement."
      );
    }

    return data.data || [];

  } catch (error) {
    console.error(
      "Erreur getDomainesEncadrementService :",
      error
    );

    throw error;
  }
};


// ============================================================
// 2. RECHERCHER UN ÉTUDIANT POUR L'ENREGISTRER
// COMME ENCADREUR
// ============================================================

export const rechercherEtudiantPourEncadrementService = async ({
  matricule,
}) => {
  try {
    const response = await apiFetch(
      `${BASE_URL}/etudiant-encadrement/rechercher`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          matricule,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Erreur lors de la recherche de l'étudiant."
      );
    }

    return data.data || {};

  } catch (error) {
    console.error(
      "Erreur rechercherEtudiantPourEncadrementService :",
      error
    );

    throw error;
  }
};


// ============================================================
// 3. ENREGISTRER UN ÉTUDIANT COMME ENCADREUR
// ============================================================

export const creerEncadreurService = async ({
  etudiantId,
  codeMention,
  nomDomaine,
  statut = "valide",
}) => {
  try {
    const response = await apiFetch(
      `${BASE_URL}/encadreurs/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          etudiantId,
          codeMention,
          nomDomaine,
          statut,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message:
          data.message ||
          "Erreur lors de l'enregistrement de l'encadreur.",
      };
    }

    return {
      success: true,
      message:
        data.message ||
        "Encadreur enregistré avec succès.",
      encadreur: data.data?.encadreur || null,
      domaine: data.data?.domaine || null,
      association: data.data?.association || null,
      annee_academique: data.data?.annee_academique || null,
    };

  } catch (error) {
    console.error(
      "Erreur creerEncadreurService :",
      error
    );

    return {
      success: false,
      message: "Erreur réseau.",
    };
  }
};


