

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import "./CreateEncadreur.css";

// import {
//     getDomainesEncadrementService,
//     rechercherEtudiantPourEncadrementService,
//     creerEncadreurService,
// } from "./createEncadreurService";

// // ============================================================
// // COMPOSANT : CREATE ENCADREUR
// // ============================================================

// const CreateEncadreur = ({ code_mention }) => {

//     // ============================================================
//     // ÉTATS
//     // ============================================================

//     const [matricule, setMatricule] = useState("");
//     const [etudiant, setEtudiant] = useState(null);
//     const [domaines, setDomaines] = useState([]);
//     const [domaineSelectionne, setDomaineSelectionne] = useState("");

//     const [rechercheDomaine, setRechercheDomaine] = useState("");
//     const [listeDomainesOuverte, setListeDomainesOuverte] = useState(false);

//     const [chargementDomaines, setChargementDomaines] = useState(false);
//     const [rechercheEnCours, setRechercheEnCours] = useState(false);
//     const [enregistrementEnCours, setEnregistrementEnCours] = useState(false);

//     const [erreur, setErreur] = useState("");
//     const [messageSucces, setMessageSucces] = useState("");
//     const [encadreurCree, setEncadreurCree] = useState(null);

//     const [message, setMessage] = useState("");
//     const [messageType, setMessageType] = useState("");

//     // Référence du combo box pour détecter les clics extérieurs.
//     const domaineRef = useRef(null);


//     // =========================
//     // Notification
//     // =========================

//     const showMessage = (msg, type = "success") => {
//     setMessage(msg);
//     setMessageType(type);

//     setTimeout(() => {
//         setMessage("");
//         setMessageType("");
//     }, 6000);
//     };

//     // ============================================================
//     // CHARGEMENT DES DOMAINES D'ENCADREMENT
//     // ============================================================

//     useEffect(() => {
//         const chargerDomaines = async () => {
//             try {
//                 setChargementDomaines(true);
//                 setErreur("");

//                 const resultat = await getDomainesEncadrementService();

//                 setDomaines(Array.isArray(resultat) ? resultat : []);

//             } catch (error) {
//                 setErreur(
//                     error?.message ||
//                     "Impossible de récupérer les domaines d'encadrement."
//                 );
//             } finally {
//                 setChargementDomaines(false);
//             }
//         };

//         chargerDomaines();
//     }, []);

//     // ============================================================
//     // FERMETURE DU COMBO BOX EN CAS DE CLIC EXTÉRIEUR
//     // ============================================================

//     useEffect(() => {
//         const fermerListe = (event) => {
//             if (
//                 domaineRef.current &&
//                 !domaineRef.current.contains(event.target)
//             ) {
//                 setListeDomainesOuverte(false);
//             }
//         };

//         document.addEventListener("mousedown", fermerListe);

//         return () => {
//             document.removeEventListener("mousedown", fermerListe);
//         };
//     }, []);

//     // ============================================================
//     // RECHERCHE ET FILTRAGE DES DOMAINES
//     // ============================================================

//     const domainesFiltres = useMemo(() => {
//         const recherche = rechercheDomaine.trim().toLowerCase();

//         return domaines.filter((domaine) => {
//             const nomDomaine =
//                 typeof domaine === "string"
//                     ? domaine
//                     : domaine.nom;

//             return (
//                 nomDomaine &&
//                 nomDomaine.toLowerCase().includes(recherche)
//             );
//         });
//     }, [domaines, rechercheDomaine]);

//     // ============================================================
//     // SÉLECTION D'UN DOMAINE
//     // ============================================================

//     const selectionnerDomaine = (nomDomaine) => {
//         setDomaineSelectionne(nomDomaine);
//         setRechercheDomaine(nomDomaine);
//         setListeDomainesOuverte(false);
//         setErreur("");
//     };

//     // ============================================================
//     // RECHERCHE D'UN ÉTUDIANT PAR MATRICULE
//     // ============================================================

//     const handleRecherche = async (event) => {
//         event.preventDefault();

//         if (!matricule.trim()) {
//             setErreur("Veuillez saisir le matricule de l'étudiant.");
//             return;
//         }

//         try {
//             setRechercheEnCours(true);
//             setErreur("");
//             setMessageSucces("");
//             setEtudiant(null);
//             setDomaineSelectionne("");
//             setRechercheDomaine("");
//             setListeDomainesOuverte(false);
//             setEncadreurCree(null);

//             const resultat =
//                 await rechercherEtudiantPourEncadrementService({
//                     matricule: matricule.trim(),
//                 });

//             if (!resultat?.etudiant) {
//                 setErreur(
//                     "Aucun étudiant ne correspond à ce matricule."
//                 );
//                 return;
//             }

//             setEtudiant({
//                 ...resultat.etudiant,
//                 promotions: Array.isArray(resultat.promotions)
//                     ? resultat.promotions
//                     : [],
//             });

//         } catch (error) {
//             setErreur(
//                 error?.message ||
//                 "Une erreur est survenue pendant la recherche."
//             );
//         } finally {
//             setRechercheEnCours(false);
//         }
//     };

//     // ============================================================
//     // ENREGISTREMENT DE L'ENCADREUR
//     // ============================================================

//     const handleEnregistrement = async () => {

//         if (!etudiant) {
//             setErreur("Veuillez d'abord rechercher un étudiant.");
//             return;
//         }

//         if (!domaineSelectionne) {
//             setErreur("Veuillez sélectionner un domaine d'encadrement.");
//             return;
//         }

//         if (!code_mention) {
//             setErreur("Le code de la mention est introuvable.");
//             return;
//         }

//         try {
//             setEnregistrementEnCours(true);
//             setErreur("");
//             setMessageSucces("");

//             const resultat = await creerEncadreurService({
//                 etudiantId: etudiant.id_etudiant,
//                 codeMention: code_mention,
//                 nomDomaine: domaineSelectionne,
//                 statut: "valide",
//             });

//             if (!resultat?.success) {
//                 setErreur(
//                     resultat?.message ||
//                     "Impossible d'enregistrer cet encadreur."
//                 );
//                 return;
//             }

//             // =====================================================
//             // CONSTRUIRE LA FICHE DE L'ENCADREUR CRÉÉ
//             // =====================================================

//             setEncadreurCree({
//                 nom_complet: etudiant.nom_complet,
//                 domaine: resultat.domaine?.nom_domaine ||
//                     domaineSelectionne,
//                 statut: resultat.encadreur?.statut || "valide",
//                 date_enregistrement:
//                     resultat.encadreur?.date_enregistrement || null,
//                 annee_academique:
//                     resultat.annee_academique || null,
//             });

//             setMessageSucces(
//                 resultat.message ||
//                 "L'encadreur a été enregistré avec succès."
//             );

//             // =====================================================
//             // RÉINITIALISATION DU FORMULAIRE
//             // =====================================================

//             setMatricule("");
//             setEtudiant(null);
//             setDomaineSelectionne("");
//             setRechercheDomaine("");
//             setListeDomainesOuverte(false);

//         } catch (error) {
//             setErreur(
//                 error?.message ||
//                 "Impossible d'enregistrer cet encadreur."
//             );
//         } finally {
//             setEnregistrementEnCours(false);
//         }
//     };

//     // ============================================================
//     // FORMATAGE DES INFORMATIONS ACADÉMIQUES
//     // ============================================================

//     const promotions = useMemo(() => {
//         if (!Array.isArray(etudiant?.promotions)) return [];

//         return etudiant.promotions;
//     }, [etudiant]);

//     const formaterNombre = (valeur) => {
//         if (valeur === null || valeur === undefined || valeur === "") {
//             return "Non disponible";
//         }

//         return valeur;
//     };

//     // ============================================================
//     // AFFICHAGE
//     // ============================================================

//     return (
//         <div className="create-encadreur">
//             {message && (
//             <div className={`notification ${messageType}`}>
//                 {message}
//             </div>
//             )}

//             {/* EN-TÊTE */}

//             <div className="ce-page-header">
//                 <div className="ce-header-icon">
//                     <svg viewBox="0 0 24 24" aria-hidden="true">
//                         <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
//                         <circle cx="9" cy="7" r="4" />
//                         <path d="M19 8v6M22 11h-6" />
//                     </svg>
//                 </div>

//                 <div>
//                     <h2>Gestion des encadreurs</h2>
//                     <p>
//                         Enregistrement d'un étudiant comme encadreur
//                         et attribution de son domaine d'intervention.
//                     </p>
//                 </div>
//             </div>

//             {/* MESSAGES */}

//             {erreur && (
//                 <div className="ce-alert ce-alert-error" role="alert">
//                     <span className="ce-alert-icon">!</span>
//                     <span>{erreur}</span>

//                     <button
//                         type="button"
//                         onClick={() => setErreur("")}
//                         aria-label="Fermer le message"
//                     >
//                         ×
//                     </button>
//                 </div>
//             )}

//             {messageSucces && (
//                 <div className="ce-alert ce-alert-success" role="status">
//                     <span className="ce-alert-icon">✓</span>
//                     <span>{messageSucces}</span>
//                 </div>
//             )}

//             {/* RECHERCHE DE L'ÉTUDIANT */}

//             <section className="ce-card">
//                 <div className="ce-section-heading">
//                     <div className="ce-section-number">01</div>

//                     <div>
//                         <h3>Rechercher un étudiant</h3>
//                         <p>
//                             Saisissez le matricule de l'étudiant à enregistrer.
//                         </p>
//                     </div>
//                 </div>

//                 <form className="ce-search-form" onSubmit={handleRecherche}>
//                     <div className="ce-form-group">
//                         <label htmlFor="ce-matricule">
//                             Matricule de l'étudiant
//                         </label>

//                         <input
//                             id="ce-matricule"
//                             type="text"
//                             value={matricule}
//                             onChange={(event) =>
//                                 setMatricule(event.target.value)
//                             }
//                             placeholder="Ex. : 2023XXXX"
//                             autoComplete="off"
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         className="ce-btn ce-btn-primary"
//                         disabled={rechercheEnCours}
//                     >
//                         {rechercheEnCours ? (
//                             <>
//                                 <span className="ce-spinner" />
//                                 Recherche...
//                             </>
//                         ) : (
//                             <>
//                                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                                     <circle cx="11" cy="11" r="7" />
//                                     <path d="m16 16 4 4" />
//                                 </svg>
//                                 Rechercher
//                             </>
//                         )}
//                     </button>
//                 </form>
//             </section>

//             {/* INFORMATIONS DE L'ÉTUDIANT */}

//             {etudiant && (
//                 <section className="ce-card">
//                     <div className="ce-section-heading">
//                         <div className="ce-section-number">02</div>

//                         <div>
//                             <h3>Informations de l'étudiant</h3>
//                             <p>
//                                 Vérifiez son identité et son parcours académique.
//                             </p>
//                         </div>
//                     </div>

//                     <div className="ce-student-profile">
//                         <div className="ce-student-photo">
//                             {etudiant.photo_url ? (
//                                 <img
//                                     src={etudiant.photo_url}
//                                     alt={`Photo de ${
//                                         etudiant.nom_complet || "l'étudiant"
//                                     }`}
//                                 />
//                             ) : (
//                                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                                     <circle cx="12" cy="8" r="4" />
//                                     <path d="M4 21a8 8 0 0 1 16 0" />
//                                 </svg>
//                             )}
//                         </div>

//                         <div className="ce-student-identity">
//                             <span className="ce-overline">
//                                 ÉTUDIANT IDENTIFIÉ
//                             </span>

//                             <h4>
//                                 {etudiant.nom_complet ||
//                                     "Nom non disponible"}
//                             </h4>

//                             <div className="ce-student-details">
//                                 <span>
//                                     <strong>Matricule :</strong>{" "}
//                                     {etudiant.matricule || matricule}
//                                 </span>

//                                 <span>
//                                     <strong>Email :</strong>{" "}
//                                     {etudiant.email || "Non renseigné"}
//                                 </span>
//                             </div>
//                         </div>

//                         <span className="ce-verified-label">
//                             <span /> Identifié
//                         </span>
//                     </div>

//                     {/* PARCOURS ACADÉMIQUE */}

//                     <div className="ce-subsection-heading">
//                         <h4>Parcours académique</h4>

//                         <span>
//                             {promotions.length} promotion(s)
//                         </span>
//                     </div>

//                     {promotions.length > 0 ? (
//                         <div className="ce-table-wrapper">
//                             <table className="ce-academic-table">
//                                 <thead>
//                                     <tr>
//                                         <th>Promotion</th>
//                                         <th>Année académique</th>
//                                         <th>Moyenne</th>
//                                         <th>Pourcentage</th>
//                                         <th>Crédits validés</th>
//                                     </tr>
//                                 </thead>

//                                 <tbody>
//                                     {promotions.map((promotion, index) => (
//                                         <tr
//                                             key={
//                                                 promotion.promotion_version_id ||
//                                                 index
//                                             }
//                                         >
//                                             <td>
//                                                 <strong>
//                                                     {promotion.nom_promotion ||
//                                                         "Non disponible"}
//                                                 </strong>
//                                             </td>

//                                             <td>
//                                                 {formaterNombre(
//                                                     promotion.annee_academique
//                                                 )}
//                                             </td>

//                                             <td>
//                                                 {formaterNombre(
//                                                     promotion.resultats
//                                                         ?.moyenne_generale
//                                                 )}
//                                             </td>

//                                             <td>
//                                                 {promotion.resultats
//                                                     ?.pourcentage !== null &&
//                                                 promotion.resultats
//                                                     ?.pourcentage !== undefined
//                                                     ? `${promotion.resultats.pourcentage} %`
//                                                     : "Non disponible"}
//                                             </td>

//                                             <td>
//                                                 {formaterNombre(
//                                                     promotion.resultats
//                                                         ?.credits_valides
//                                                 )}
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     ) : (
//                         <div className="ce-empty-state ce-empty-compact">
//                             Aucune information de parcours académique disponible.
//                         </div>
//                     )}
//                 </section>
//             )}

//             {/* DOMAINE D'ENCADREMENT */}

//             {etudiant && (
//                 <section className="ce-card">
//                     <div className="ce-section-heading">
//                         <div className="ce-section-number">03</div>

//                         <div>
//                             <h3>Domaine d'encadrement</h3>
//                             <p>
//                                 Recherchez et sélectionnez un domaine d'intervention.
//                             </p>
//                         </div>
//                     </div>

//                     <div className="ce-combobox-container" ref={domaineRef}>

//                         <label
//                             className="ce-combobox-label"
//                             htmlFor="ce-domaine-search"
//                         >
//                             Sélectionner un domaine
//                         </label>

//                         <div
//                             className={`ce-combobox ${
//                                 listeDomainesOuverte ? "ce-combobox-open" : ""
//                             }`}
//                         >
//                             <input
//                                 id="ce-domaine-search"
//                                 type="text"
//                                 value={rechercheDomaine}
//                                 onChange={(event) => {
//                                     setRechercheDomaine(event.target.value);
//                                     setDomaineSelectionne("");
//                                     setListeDomainesOuverte(true);
//                                 }}
//                                 onFocus={() => {
//                                     setListeDomainesOuverte(true);
//                                 }}
//                                 onKeyDown={(event) => {
//                                     if (event.key === "Escape") {
//                                         setListeDomainesOuverte(false);
//                                     }

//                                     if (
//                                         event.key === "Enter" &&
//                                         listeDomainesOuverte &&
//                                         domainesFiltres.length > 0
//                                     ) {
//                                         event.preventDefault();

//                                         const premierDomaine =
//                                             typeof domainesFiltres[0] === "string"
//                                                 ? domainesFiltres[0]
//                                                 : domainesFiltres[0].nom;

//                                         selectionnerDomaine(premierDomaine);
//                                     }
//                                 }}
//                                 placeholder={
//                                     chargementDomaines
//                                         ? "Chargement des domaines..."
//                                         : "Rechercher ou sélectionner un domaine..."
//                                 }
//                                 autoComplete="off"
//                                 disabled={chargementDomaines}
//                                 role="combobox"
//                                 aria-expanded={listeDomainesOuverte}
//                                 aria-controls="ce-domaines-list"
//                                 aria-autocomplete="list"
//                             />

//                             <button
//                                 type="button"
//                                 className="ce-combobox-arrow"
//                                 onClick={() => {
//                                     setListeDomainesOuverte(
//                                         !listeDomainesOuverte
//                                     );
//                                 }}
//                                 disabled={chargementDomaines}
//                                 aria-label="Afficher les domaines"
//                             >
//                                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                                     <path d="m6 9 6 6 6-6" />
//                                 </svg>
//                             </button>
//                         </div>

//                         {/* LISTE DÉROULANTE */}

//                         {listeDomainesOuverte && !chargementDomaines && (
//                             <div
//                                 className="ce-combobox-dropdown"
//                                 id="ce-domaines-list"
//                                 role="listbox"
//                             >
//                                 {domainesFiltres.length > 0 ? (
//                                     domainesFiltres.map((domaine, index) => {
//                                         const nomDomaine =
//                                             typeof domaine === "string"
//                                                 ? domaine
//                                                 : domaine.nom;

//                                         if (!nomDomaine) return null;

//                                         const selectionne =
//                                             domaineSelectionne === nomDomaine;

//                                         return (
//                                             <button
//                                                 type="button"
//                                                 key={`${nomDomaine}-${index}`}
//                                                 className={`ce-combobox-option ${
//                                                     selectionne ? "selected" : ""
//                                                 }`}
//                                                 onClick={() =>
//                                                     selectionnerDomaine(
//                                                         nomDomaine
//                                                     )
//                                                 }
//                                                 role="option"
//                                                 aria-selected={selectionne}
//                                             >
//                                                 <span>{nomDomaine}</span>

//                                                 {selectionne && (
//                                                     <span className="ce-combobox-check">
//                                                         ✓
//                                                     </span>
//                                                 )}
//                                             </button>
//                                         );
//                                     })
//                                 ) : (
//                                     <div className="ce-combobox-empty">
//                                         Aucun domaine ne correspond à votre recherche.
//                                     </div>
//                                 )}
//                             </div>
//                         )}

//                         {/* DOMAINE SÉLECTIONNÉ */}

//                         {domaineSelectionne && (
//                             <div className="ce-combobox-selection">
//                                 <span className="ce-combobox-selection-icon">
//                                     ✓
//                                 </span>

//                                 <span>
//                                     Domaine sélectionné :
//                                     <strong>{domaineSelectionne}</strong>
//                                 </span>

//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         setDomaineSelectionne("");
//                                         setRechercheDomaine("");
//                                     }}
//                                     aria-label="Retirer le domaine sélectionné"
//                                 >
//                                     ×
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 </section>
//             )}

//             {/* BOUTON D'ENREGISTREMENT */}

//             {etudiant && (
//                 <div className="ce-form-actions">
//                     <button
//                         type="button"
//                         className="ce-btn ce-btn-primary ce-btn-save"
//                         onClick={handleEnregistrement}
//                         disabled={
//                             enregistrementEnCours ||
//                             !domaineSelectionne
//                         }
//                     >
//                         {enregistrementEnCours ? (
//                             <>
//                                 <span className="ce-spinner" />
//                                 Enregistrement...
//                             </>
//                         ) : (
//                             <>
//                                 <svg viewBox="0 0 24 24" aria-hidden="true">
//                                     <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
//                                     <path d="M17 21v-8H7v8M7 3v5h8" />
//                                 </svg>

//                                 Enregistrer l'encadreur
//                             </>
//                         )}
//                     </button>
//                 </div>
//             )}

//             {/* CONFIRMATION : ENCADREUR CRÉÉ */}

//             {encadreurCree && (
//                 <section className="ce-card ce-created-card">
//                     <div className="ce-created-heading">
//                         <div className="ce-created-icon">✓</div>

//                         <div>
//                             <h3>Encadreur enregistré</h3>
//                             <p>
//                                 Le profil de l'encadreur a été créé avec succès.
//                             </p>
//                         </div>
//                     </div>

//                     <div className="ce-created-profile">
//                         <div className="ce-created-person">
//                             <div className="ce-created-avatar">
//                                 {(encadreurCree.nom_complet || "E")
//                                     .charAt(0)
//                                     .toUpperCase()}
//                             </div>

//                             <div>
//                                 <span className="ce-overline">
//                                     NOM DE L'ENCADREUR
//                                 </span>

//                                 <h4>{encadreurCree.nom_complet}</h4>
//                             </div>
//                         </div>

//                         <span className="ce-status-valid">
//                             {encadreurCree.statut}
//                         </span>
//                     </div>

//                     <div className="ce-created-domains">
//                         <h4>Domaine associé</h4>

//                         <div className="ce-created-tags">
//                             <span>{encadreurCree.domaine}</span>
//                         </div>
//                     </div>

//                     {encadreurCree.annee_academique && (
//                         <div className="ce-created-domains">
//                             <h4>Année académique</h4>
//                             <p>{encadreurCree.annee_academique}</p>
//                         </div>
//                     )}
//                 </section>
//             )}
//         </div>
//     );
// };

// export default CreateEncadreur;







import React, { useEffect, useMemo, useRef, useState } from "react";
import "./CreateEncadreur.css";

import {
    getDomainesEncadrementService,
    rechercherEtudiantPourEncadrementService,
    creerEncadreurService,
} from "./createEncadreurService";

// ============================================================
// COMPOSANT : CREATE ENCADREUR
// ============================================================

const CreateEncadreur = ({ code_mention }) => {

    // ============================================================
    // ÉTATS
    // ============================================================

    const [matricule, setMatricule] = useState("");
    const [etudiant, setEtudiant] = useState(null);
    const [domaines, setDomaines] = useState([]);
    const [domaineSelectionne, setDomaineSelectionne] = useState("");

    const [rechercheDomaine, setRechercheDomaine] = useState("");
    const [listeDomainesOuverte, setListeDomainesOuverte] = useState(false);

    const [chargementDomaines, setChargementDomaines] = useState(false);
    const [rechercheEnCours, setRechercheEnCours] = useState(false);
    const [enregistrementEnCours, setEnregistrementEnCours] = useState(false);

    const [encadreurCree, setEncadreurCree] = useState(null);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    // Référence du combo box pour détecter les clics extérieurs.
    const domaineRef = useRef(null);

    // Référence du timer de notification.
    const notificationTimer = useRef(null);

    // =========================
    // Notification
    // =========================

    const showMessage = (msg, type = "success") => {

        if (notificationTimer.current) {
            clearTimeout(notificationTimer.current);
        }

        setMessage(msg);
        setMessageType(type);

        notificationTimer.current = setTimeout(() => {
            setMessage("");
            setMessageType("");
            notificationTimer.current = null;
        }, 6000);
    };

    // Nettoyage du timer à la destruction du composant.
    useEffect(() => {
        return () => {
            if (notificationTimer.current) {
                clearTimeout(notificationTimer.current);
            }
        };
    }, []);

    // ============================================================
    // CHARGEMENT DES DOMAINES D'ENCADREMENT
    // ============================================================

    useEffect(() => {
        const chargerDomaines = async () => {
            try {
                setChargementDomaines(true);

                const resultat = await getDomainesEncadrementService();

                setDomaines(Array.isArray(resultat) ? resultat : []);

            } catch (error) {
                showMessage(
                    error?.message ||
                    "Impossible de récupérer les domaines d'encadrement.",
                    "error"
                );
            } finally {
                setChargementDomaines(false);
            }
        };

        chargerDomaines();
    }, []);

    // ============================================================
    // FERMETURE DU COMBO BOX EN CAS DE CLIC EXTÉRIEUR
    // ============================================================

    useEffect(() => {
        const fermerListe = (event) => {
            if (
                domaineRef.current &&
                !domaineRef.current.contains(event.target)
            ) {
                setListeDomainesOuverte(false);
            }
        };

        document.addEventListener("mousedown", fermerListe);

        return () => {
            document.removeEventListener("mousedown", fermerListe);
        };
    }, []);

    // ============================================================
    // RECHERCHE ET FILTRAGE DES DOMAINES
    // ============================================================

    const domainesFiltres = useMemo(() => {
        const recherche = rechercheDomaine.trim().toLowerCase();

        return domaines.filter((domaine) => {
            const nomDomaine =
                typeof domaine === "string"
                    ? domaine
                    : domaine.nom;

            return (
                nomDomaine &&
                nomDomaine.toLowerCase().includes(recherche)
            );
        });
    }, [domaines, rechercheDomaine]);

    // ============================================================
    // SÉLECTION D'UN DOMAINE
    // ============================================================

    const selectionnerDomaine = (nomDomaine) => {
        setDomaineSelectionne(nomDomaine);
        setRechercheDomaine(nomDomaine);
        setListeDomainesOuverte(false);
    };

    // ============================================================
    // RECHERCHE D'UN ÉTUDIANT PAR MATRICULE
    // ============================================================

    const handleRecherche = async (event) => {
        event.preventDefault();

        if (!matricule.trim()) {
            showMessage(
                "Veuillez saisir le matricule de l'étudiant.",
                "error"
            );
            return;
        }

        try {
            setRechercheEnCours(true);
            setEtudiant(null);
            setDomaineSelectionne("");
            setRechercheDomaine("");
            setListeDomainesOuverte(false);
            setEncadreurCree(null);

            const resultat =
                await rechercherEtudiantPourEncadrementService({
                    matricule: matricule.trim(),
                });

            if (!resultat?.etudiant) {
                showMessage(
                    "Aucun étudiant ne correspond à ce matricule.",
                    "error"
                );
                return;
            }

            setEtudiant({
                ...resultat.etudiant,
                promotions: Array.isArray(resultat.promotions)
                    ? resultat.promotions
                    : [],
            });

        } catch (error) {
            showMessage(
                error?.message ||
                "Une erreur est survenue pendant la recherche.",
                "error"
            );
        } finally {
            setRechercheEnCours(false);
        }
    };

    // ============================================================
    // ENREGISTREMENT DE L'ENCADREUR
    // ============================================================

    const handleEnregistrement = async () => {

        if (!etudiant) {
            showMessage(
                "Veuillez d'abord rechercher un étudiant.",
                "error"
            );
            return;
        }

        if (!domaineSelectionne) {
            showMessage(
                "Veuillez sélectionner un domaine d'encadrement.",
                "error"
            );
            return;
        }

        if (!code_mention) {
            showMessage(
                "Le code de la mention est introuvable.",
                "error"
            );
            return;
        }

        try {
            setEnregistrementEnCours(true);

            const resultat = await creerEncadreurService({
                etudiantId: etudiant.id_etudiant,
                codeMention: code_mention,
                nomDomaine: domaineSelectionne,
                statut: "valide",
            });

            if (!resultat?.success) {
                showMessage(
                    resultat?.message ||
                    "Impossible d'enregistrer cet encadreur.",
                    "error"
                );
                return;
            }

            // =====================================================
            // CONSTRUIRE LA FICHE DE L'ENCADREUR CRÉÉ
            // =====================================================

            setEncadreurCree({
                nom_complet: etudiant.nom_complet,
                domaine: resultat.domaine?.nom_domaine ||
                    domaineSelectionne,
                statut: resultat.encadreur?.statut || "valide",
                date_enregistrement:
                    resultat.encadreur?.date_enregistrement || null,
                annee_academique:
                    resultat.annee_academique || null,
            });

            showMessage(
                resultat.message ||
                "L'encadreur a été enregistré avec succès.",
                "success"
            );

            // =====================================================
            // RÉINITIALISATION DU FORMULAIRE
            // =====================================================

            setMatricule("");
            setEtudiant(null);
            setDomaineSelectionne("");
            setRechercheDomaine("");
            setListeDomainesOuverte(false);

        } catch (error) {
            showMessage(
                error?.message ||
                "Impossible d'enregistrer cet encadreur.",
                "error"
            );
        } finally {
            setEnregistrementEnCours(false);
        }
    };

    // ============================================================
    // FORMATAGE DES INFORMATIONS ACADÉMIQUES
    // ============================================================

    const promotions = useMemo(() => {
        if (!Array.isArray(etudiant?.promotions)) return [];

        return etudiant.promotions;
    }, [etudiant]);

    const formaterNombre = (valeur) => {
        if (valeur === null || valeur === undefined || valeur === "") {
            return "Non disponible";
        }

        return valeur;
    };

    // ============================================================
    // AFFICHAGE
    // ============================================================

    return (
        <div className="create-encadreur">

            {/* NOTIFICATION FLOTTANTE */}

            {message && (
                <div className={`notification ${messageType}`} role="alert">
                    {message}
                </div>
            )}

            {/* EN-TÊTE */}

            <div className="ce-page-header">
                <div className="ce-header-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M19 8v6M22 11h-6" />
                    </svg>
                </div>

                <div>
                    <h2>Gestion des encadreurs</h2>
                    <p>
                        Enregistrement d'un étudiant comme encadreur
                        et attribution de son domaine d'intervention.
                    </p>
                </div>
            </div>

            {/* RECHERCHE DE L'ÉTUDIANT */}

            <section className="ce-card">
                <div className="ce-section-heading">
                    <div className="ce-section-number">01</div>

                    <div>
                        <h3>Rechercher un étudiant</h3>
                        <p>
                            Saisissez le matricule de l'étudiant à enregistrer.
                        </p>
                    </div>
                </div>

                <form className="ce-search-form" onSubmit={handleRecherche}>
                    <div className="ce-form-group">
                        <label htmlFor="ce-matricule">
                            Matricule de l'étudiant
                        </label>

                        <input
                            id="ce-matricule"
                            type="text"
                            value={matricule}
                            onChange={(event) =>
                                setMatricule(event.target.value)
                            }
                            placeholder="Ex. : 2023XXXX"
                            autoComplete="off"
                        />
                    </div>

                    <button
                        type="submit"
                        className="ce-btn ce-btn-primary"
                        disabled={rechercheEnCours}
                    >
                        {rechercheEnCours ? (
                            <>
                                <span className="ce-spinner" />
                                Recherche...
                            </>
                        ) : (
                            <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="m16 16 4 4" />
                                </svg>
                                Rechercher
                            </>
                        )}
                    </button>
                </form>
            </section>

            {/* INFORMATIONS DE L'ÉTUDIANT */}

            {etudiant && (
                <section className="ce-card">
                    <div className="ce-section-heading">
                        <div className="ce-section-number">02</div>

                        <div>
                            <h3>Informations de l'étudiant</h3>
                            <p>
                                Vérifiez son identité et son parcours académique.
                            </p>
                        </div>
                    </div>

                    <div className="ce-student-profile">
                        <div className="ce-student-photo">
                            {etudiant.photo_url ? (
                                <img
                                    src={etudiant.photo_url}
                                    alt={`Photo de ${
                                        etudiant.nom_complet || "l'étudiant"
                                    }`}
                                />
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 21a8 8 0 0 1 16 0" />
                                </svg>
                            )}
                        </div>

                        <div className="ce-student-identity">
                            <span className="ce-overline">
                                ÉTUDIANT IDENTIFIÉ
                            </span>

                            <h4>
                                {etudiant.nom_complet ||
                                    "Nom non disponible"}
                            </h4>

                            <div className="ce-student-details">
                                <span>
                                    <strong>Matricule :</strong>{" "}
                                    {etudiant.matricule || matricule}
                                </span>

                                <span>
                                    <strong>Email :</strong>{" "}
                                    {etudiant.email || "Non renseigné"}
                                </span>
                            </div>
                        </div>

                        <span className="ce-verified-label">
                            <span /> Identifié
                        </span>
                    </div>

                    {/* PARCOURS ACADÉMIQUE */}

                    <div className="ce-subsection-heading">
                        <h4>Parcours académique</h4>

                        <span>
                            {promotions.length} promotion(s)
                        </span>
                    </div>

                    {promotions.length > 0 ? (
                        <div className="ce-table-wrapper">
                            <table className="ce-academic-table">
                                <thead>
                                    <tr>
                                        <th>Promotion</th>
                                        <th>Année académique</th>
                                        <th>Moyenne</th>
                                        <th>Pourcentage</th>
                                        <th>Crédits validés</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {promotions.map((promotion, index) => (
                                        <tr
                                            key={
                                                promotion.promotion_version_id ||
                                                index
                                            }
                                        >
                                            <td>
                                                <strong>
                                                    {promotion.nom_promotion ||
                                                        "Non disponible"}
                                                </strong>
                                            </td>

                                            <td>
                                                {formaterNombre(
                                                    promotion.annee_academique
                                                )}
                                            </td>

                                            <td>
                                                {formaterNombre(
                                                    promotion.resultats
                                                        ?.moyenne_generale
                                                )}
                                            </td>

                                            <td>
                                                {promotion.resultats
                                                    ?.pourcentage !== null &&
                                                promotion.resultats
                                                    ?.pourcentage !== undefined
                                                    ? `${promotion.resultats.pourcentage} %`
                                                    : "Non disponible"}
                                            </td>

                                            <td>
                                                {formaterNombre(
                                                    promotion.resultats
                                                        ?.credits_valides
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="ce-empty-state ce-empty-compact">
                            Aucune information de parcours académique disponible.
                        </div>
                    )}
                </section>
            )}

            {/* DOMAINE D'ENCADREMENT */}

            {etudiant && (
                <section className="ce-card">
                    <div className="ce-section-heading">
                        <div className="ce-section-number">03</div>

                        <div>
                            <h3>Domaine d'encadrement</h3>
                            <p>
                                Recherchez et sélectionnez un domaine d'intervention.
                            </p>
                        </div>
                    </div>

                    <div className="ce-combobox-container" ref={domaineRef}>

                        <label
                            className="ce-combobox-label"
                            htmlFor="ce-domaine-search"
                        >
                            Sélectionner un domaine
                        </label>

                        <div
                            className={`ce-combobox ${
                                listeDomainesOuverte ? "ce-combobox-open" : ""
                            }`}
                        >
                            <input
                                id="ce-domaine-search"
                                type="text"
                                value={rechercheDomaine}
                                onChange={(event) => {
                                    setRechercheDomaine(event.target.value);
                                    setDomaineSelectionne("");
                                    setListeDomainesOuverte(true);
                                }}
                                onFocus={() => {
                                    setListeDomainesOuverte(true);
                                }}
                                onKeyDown={(event) => {
                                    if (event.key === "Escape") {
                                        setListeDomainesOuverte(false);
                                    }

                                    if (
                                        event.key === "Enter" &&
                                        listeDomainesOuverte &&
                                        domainesFiltres.length > 0
                                    ) {
                                        event.preventDefault();

                                        const premierDomaine =
                                            typeof domainesFiltres[0] === "string"
                                                ? domainesFiltres[0]
                                                : domainesFiltres[0].nom;

                                        selectionnerDomaine(premierDomaine);
                                    }
                                }}
                                placeholder={
                                    chargementDomaines
                                        ? "Chargement des domaines..."
                                        : "Rechercher ou sélectionner un domaine..."
                                }
                                autoComplete="off"
                                disabled={chargementDomaines}
                                role="combobox"
                                aria-expanded={listeDomainesOuverte}
                                aria-controls="ce-domaines-list"
                                aria-autocomplete="list"
                            />

                            <button
                                type="button"
                                className="ce-combobox-arrow"
                                onClick={() => {
                                    setListeDomainesOuverte(
                                        !listeDomainesOuverte
                                    );
                                }}
                                disabled={chargementDomaines}
                                aria-label="Afficher les domaines"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </button>
                        </div>

                        {/* LISTE DÉROULANTE */}

                        {listeDomainesOuverte && !chargementDomaines && (
                            <div
                                className="ce-combobox-dropdown"
                                id="ce-domaines-list"
                                role="listbox"
                            >
                                {domainesFiltres.length > 0 ? (
                                    domainesFiltres.map((domaine, index) => {
                                        const nomDomaine =
                                            typeof domaine === "string"
                                                ? domaine
                                                : domaine.nom;

                                        if (!nomDomaine) return null;

                                        const selectionne =
                                            domaineSelectionne === nomDomaine;

                                        return (
                                            <button
                                                type="button"
                                                key={`${nomDomaine}-${index}`}
                                                className={`ce-combobox-option ${
                                                    selectionne ? "selected" : ""
                                                }`}
                                                onClick={() =>
                                                    selectionnerDomaine(
                                                        nomDomaine
                                                    )
                                                }
                                                role="option"
                                                aria-selected={selectionne}
                                            >
                                                <span>{nomDomaine}</span>

                                                {selectionne && (
                                                    <span className="ce-combobox-check">
                                                        ✓
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })
                                ) : (
                                    <div className="ce-combobox-empty">
                                        Aucun domaine ne correspond à votre recherche.
                                    </div>
                                )}
                            </div>
                        )}

                        {/* DOMAINE SÉLECTIONNÉ */}

                        {domaineSelectionne && (
                            <div className="ce-combobox-selection">
                                <span className="ce-combobox-selection-icon">
                                    ✓
                                </span>

                                <span>
                                    Domaine sélectionné :
                                    <strong>{domaineSelectionne}</strong>
                                </span>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setDomaineSelectionne("");
                                        setRechercheDomaine("");
                                    }}
                                    aria-label="Retirer le domaine sélectionné"
                                >
                                    ×
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* BOUTON D'ENREGISTREMENT */}

            {etudiant && (
                <div className="ce-form-actions">
                    <button
                        type="button"
                        className="ce-btn ce-btn-primary ce-btn-save"
                        onClick={handleEnregistrement}
                        disabled={
                            enregistrementEnCours ||
                            !domaineSelectionne
                        }
                    >
                        {enregistrementEnCours ? (
                            <>
                                <span className="ce-spinner" />
                                Enregistrement...
                            </>
                        ) : (
                            <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
                                    <path d="M17 21v-8H7v8M7 3v5h8" />
                                </svg>

                                Enregistrer l'encadreur
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* CONFIRMATION : ENCADREUR CRÉÉ */}

            {encadreurCree && (
                <section className="ce-card ce-created-card">
                    <div className="ce-created-heading">
                        <div className="ce-created-icon">✓</div>

                        <div>
                            <h3>Encadreur enregistré</h3>
                            <p>
                                Le profil de l'encadreur a été créé avec succès.
                            </p>
                        </div>
                    </div>

                    <div className="ce-created-profile">
                        <div className="ce-created-person">
                            <div className="ce-created-avatar">
                                {(encadreurCree.nom_complet || "E")
                                    .charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div>
                                <span className="ce-overline">
                                    NOM DE L'ENCADREUR
                                </span>

                                <h4>{encadreurCree.nom_complet}</h4>
                            </div>
                        </div>

                        <span className="ce-status-valid">
                            {encadreurCree.statut}
                        </span>
                    </div>

                    <div className="ce-created-domains">
                        <h4>Domaine associé</h4>

                        <div className="ce-created-tags">
                            <span>{encadreurCree.domaine}</span>
                        </div>
                    </div>

                    {encadreurCree.annee_academique && (
                        <div className="ce-created-domains">
                            <h4>Année académique</h4>
                            <p>{encadreurCree.annee_academique}</p>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default CreateEncadreur;

