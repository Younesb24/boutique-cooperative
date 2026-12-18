
"use client";

import { useState } from "react";
import styles from "./ClientForm.module.css";

// COOP-32 : titre et bouton personnalisables (réutilisé pour la pré-commande)
export default function ClientForm({
  onValid,
  title = "Informations client",
  submitLabel = "Commander sur WhatsApp",
}) {
  const [client, setClient] = useState({
    nom: "",
    telephone: "",
    ville: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setClient((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    const telephone = client.telephone.replace(/\s/g, "");

    if (!client.nom.trim()) {
      newErrors.nom = "Le nom est obligatoire.";
    }

    if (!telephone) {
      newErrors.telephone = "Le téléphone est obligatoire.";
    } else if (!/^(?:0[67]\d{8}|\+212[67]\d{8})$/.test(telephone)) {
      newErrors.telephone = "Veuillez saisir un numéro valide.";
    }

    if (!client.ville.trim()) {
      newErrors.ville = "La ville est obligatoire.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);

      onValid?.({
        nom: client.nom.trim(),
        telephone,
        ville: client.ville.trim(),
      });
    } else {
      setSuccess(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2>{title}</h2>

      <p>Veuillez renseigner vos coordonnées.</p>

      <div>
        <label htmlFor="nom">Nom complet *</label>
        <input
          id="nom"
          type="text"
          name="nom"
          value={client.nom}
          onChange={handleChange}
          placeholder="Votre nom complet"
          autoComplete="name"
          required
        />
        {errors.nom && (
          <p style={{ color: "red" }}>{errors.nom}</p>
        )}
      </div>

      <div>
        <label htmlFor="telephone">Téléphone *</label>
        <input
          id="telephone"
          type="tel"
          name="telephone"
          value={client.telephone}
          onChange={handleChange}
          placeholder="06XXXXXXXX"
          autoComplete="tel"
          required
        />
        {errors.telephone && (
          <p style={{ color: "red" }}>{errors.telephone}</p>
        )}
      </div>

      <div>
        <label htmlFor="ville">Ville *</label>
        <input
          id="ville"
          type="text"
          name="ville"
          value={client.ville}
          onChange={handleChange}
          placeholder="Votre ville"
          autoComplete="address-level2"
          required
        />
        {errors.ville && (
          <p style={{ color: "red" }}>{errors.ville}</p>
        )}
      </div>

      <button type="submit" className="btn">
        {submitLabel}
      </button>

      {success && (
        <p style={{ color: "green" }}>
          Informations validées avec succès.
        </p>
      )}

      <p>* Champs obligatoires</p>
    </form>
  );
}

