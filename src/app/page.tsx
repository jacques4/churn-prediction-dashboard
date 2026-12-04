/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/static-components */
'use client';
import { useState } from 'react';
import axios from 'axios';

// Type pour nos données
type ClientData = {
  gender: string;
  SeniorCitizen: number;
  Partner: string;
  Dependents: string;
  tenure: number;
  PhoneService: string;
  MultipleLines: string;
  InternetService: string;
  OnlineSecurity: string;
  OnlineBackup: string;
  DeviceProtection: string;
  TechSupport: string;
  StreamingTV: string;
  StreamingMovies: string;
  Contract: string;
  PaperlessBilling: string;
  PaymentMethod: string;
  MonthlyCharges: number;
  TotalCharges: number;
};

const initialData: ClientData = {
  gender: "Female", SeniorCitizen: 0, Partner: "No", Dependents: "No",
  tenure: 12, PhoneService: "Yes", MultipleLines: "No",
  InternetService: "DSL", OnlineSecurity: "No", OnlineBackup: "No",
  DeviceProtection: "No", TechSupport: "No", StreamingTV: "No",
  StreamingMovies: "No", Contract: "Month-to-month", PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check", MonthlyCharges: 50.0, TotalCharges: 600.0
};

export default function Home() {
  const [formData, setFormData] = useState<ClientData>(initialData);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // On convertit les nombres pour les champs numériques
    const isNumber = ["tenure", "MonthlyCharges", "TotalCharges", "SeniorCitizen"].includes(name);
    setFormData({ ...formData, [name]: isNumber ? Number(value) : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await axios.post('http://127.0.0.1:5000/predict', formData);
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Erreur : Vérifie que l'API Flask est bien lancée sur le port 5000.");
    }
    setLoading(false);
  };

  // Composant réutilisable pour les Select
  const SelectField = ({ label, name, options, helpText }: any) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-300">{label}</label>
      <select name={name} value={(formData as any)[name]} onChange={handleChange}
        className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white focus:outline-none focus:border-blue-500">
        {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <span className="text-xs text-gray-500">{helpText}</span>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-400 mb-2">Customer Intelligence</h1>
          <p className="text-gray-400">Prédisez le risque de départ (Churn) d&apos;un client en fonction de son profil.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 flex flex-col gap-4">
            <h2 className="text-xl font-bold border-b border-gray-600 pb-2 mb-2">Informations du Client</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <SelectField label="Genre" name="gender" options={["Female", "Male"]} helpText="Le genre du client." />
              <SelectField label="Senior (65+)" name="SeniorCitizen" options={[0, 1]} helpText="1 = Senior, 0 = Non." />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SelectField label="A un partenaire" name="Partner" options={["Yes", "No"]} helpText="Vit en couple ?" />
              <SelectField label="A des personnes à charge" name="Dependents" options={["Yes", "No"]} helpText="A des enfants/parents à charge ?" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-300">Ancienneté (mois)</label>
                <input type="number" name="tenure" value={formData.tenure} onChange={handleChange} min="0" max="72"
                  className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white focus:outline-none focus:border-blue-500" />
                <span className="text-xs text-gray-500">Nombre de mois passés chez l&apos;entreprise.</span>
              </div>
              <SelectField label="Contrat" name="Contract" options={["Month-to-month", "One year", "Two year"]} helpText="Type d'engagement." />
            </div>

            <SelectField label="Service Internet" name="InternetService" options={["DSL", "Fiber optic", "No"]} helpText="Technologie de connexion." />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-300">Facture Mensuelle ($)</label>
                <input type="number" step="0.01" name="MonthlyCharges" value={formData.MonthlyCharges} onChange={handleChange}
                  className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white focus:outline-none focus:border-blue-500" />
                <span className="text-xs text-gray-500">Montant payé chaque mois.</span>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-300">Total Facturé ($)</label>
                <input type="number" step="0.01" name="TotalCharges" value={formData.TotalCharges} onChange={handleChange}
                  className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white focus:outline-none focus:border-blue-500" />
                <span className="text-xs text-gray-500">Total payé depuis le début.</span>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition">
              {loading ? "Analyse en cours..." : "Analyser le risque de départ"}
            </button>
          </form>

          {/* Résultat & Explications */}
          <div className="flex flex-col gap-6">
            {result ? (
              <div className={`p-6 rounded-xl border-2 shadow-lg ${result.churn_prediction === 1 ? 'border-red-500 bg-red-900/20' : 'border-green-500 bg-green-900/20'}`}>
                <h2 className="text-2xl font-bold mb-2">{result.message}</h2>
                <p className="text-lg">Probabilité de départ : <span className="font-bold text-xl">{(result.churn_probability * 100).toFixed(1)}%</span></p>
                <div className="w-full bg-gray-700 rounded-full h-2.5 mt-4">
                  <div className={`h-2.5 rounded-full ${result.churn_prediction === 1 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${result.churn_probability * 100}%` }}></div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-gray-400 text-center flex flex-col justify-center h-full">
                <p className="text-lg">Remplissez le formulaire et cliquez sur &quot;Analyser&quot; pour voir la prédiction de l&apos;Intelligence Artificielle.</p>
              </div>
            )}

            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
              <h3 className="text-lg font-bold text-gray-200 mb-3">💡 Comment ça marche ?</h3>
              <ul className="text-sm text-gray-400 space-y-2 list-disc pl-4">
                <li>Le modèle <strong className="text-white">Random Forest</strong> a été entraîné sur les données historiques de 7000 clients.</li>
                <li>Il analyse les <strong className="text-white">19 variables</strong> saisies pour détecter des schémas typiques de départ.</li>
                <li>Par exemple : un client avec un <em>contrat mensuel</em> et une <em>ancienneté de 1 mois</em> aura un risque très élevé de partir.</li>
                <li>Le score de probabilité indique la confiance du modèle.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}