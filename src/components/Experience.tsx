
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

type ExperienceItem = {
  id: number;
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  technologies: string[];
};

const experienceData: ExperienceItem[] = [{
  id: 1,
  title: "ML Engineer / IA Générative",
  company: "ALTEN",
  location: "Direction Innovation Lab | Rennes",
  period: "06/2025 - 08/2026",
  description: [
    "Conçu et entraîné un classifieur BERT multilingue sur 4 axes (entraînement local sur GPU avec CUDA, puis cloud) : -25 % de temps de traitement et -30 % de temps de réponse",
    "Conçu et intégré des solutions NLP/LLM dans des applications métier via APIs REST (FastAPI)",
    "Structuré des workflows IA (entraînement, déploiement, monitoring) avec Airflow pour industrialiser les PoC, avec observabilité, explicabilité et versioning des modèles et des données",
    "Contribué à la v2 d'une application de cartographie de missions : images Docker, configuration d'Azure Container Apps, déploiements en production",
    "Automatisé les livraisons via Azure DevOps (Git, pipelines CI/CD)",
    "Documenté les modèles pour garantir traçabilité et auditabilité"
  ],
  technologies: ["BERT", "NLP", "LLM", "FastAPI", "Airflow", "Docker", "Azure Container Apps", "Azure DevOps", "CI/CD", "MLOps"]
}, {
  id: 2,
  title: "Consultant Junior DATA & IA",
  company: "African Development Bank",
  period: "02/2024 - 02/2025",
  description: [
    "Mis en production un système RAG multi-agents avec des API sécurisées, pour extraire l'information de documents sources et la rendre exploitable (génération de rapports)",
    "Optimisation ETL et traitements massifs avec PySpark et APIs REST",
    "Prévisions temporelles ARIMA/SARIMA (statsmodels) avec Matplotlib et Seaborn",
    "Détection de fraudes en temps réel (Random Forest, XGBoost via scikit-learn et Spark)",
    "Injection de modèles ML/DL dans des applications via Flask/FastAPI packagés Docker",
    "Conception d'API REST sécurisées (JWT, Postman, CI GitLab) et tableaux de bord Power BI et Tableau",
    "Gestion Agile de projets avec GitHub et Jira"
  ],
  technologies: ["RAG multi-agents", "NLP", "PySpark", "ARIMA/SARIMA", "scikit-learn", "Docker", "Flask/FastAPI", "API REST", "Power BI", "Tableau"]
}, {
  id: 3,
  title: "Consultant Junior IT et DATA (Young Professional Program - YPP)",
  company: "African Development Bank",
  period: "08/2023 - 02/2024",
  description: ["Archivage de données avec SANKOFA, gestion des infrastructures", "Développement d'un chatbot pour l'extraction de données à partir de documents PDF - avec du Python, NLP et des modèles d'IA pour améliorer l'interactivité", "Développement de solutions pour la gestion des stocks"],
  technologies: ["Python", "NLP", "IA", "Chatbot", "Gestion de données"]
}, {
  id: 4,
  title: "Développeur Full-Stack",
  company: "KGM Consulting",
  period: "03/2022 - 04/2023",
  description: [
    "Développement backend (Node.js, Express, Java/Spring, PHP avec Laravel et Symfony) et frontend (Angular, React) d'applications utilisées par plus de 1000 utilisateurs",
    "Conception d'API REST et de bases de données (MongoDB, SQL), avec authentification et sécurisation des accès",
    "Déploiement des applications sur AWS et optimisation des temps de chargement",
    "Analyse des besoins, conception de l'architecture logicielle et intégration des bases de données",
    "Travail en méthode Agile, avec tests et documentation technique"
  ],
  technologies: ["Node.js", "Express", "Java/Spring", "Laravel", "Symfony", "Angular", "React", "MongoDB", "SQL", "AWS", "API REST"]
}, {
  id: 5,
  title: "Développeur Web",
  company: "3W Consulting - DAKAR",
  period: "01/2021 - 03/2022",
  description: [
    "Développement d'applications web : backend (Node.js, PHP) et frontend (Angular, React)",
    "Déploiement sur AWS",
    "Maintenance corrective et évolutive des applications"
  ],
  technologies: ["Node.js", "PHP", "Angular", "React", "AWS", "Maintenance applicative"]
}];

const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  // Reveal animation on scroll
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const reveal = () => {
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', reveal);
    // Initial check
    reveal();
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  // Mobile version - Collapsible list of experiences
  const renderMobileExperience = () => {
    return (
      <div className="space-y-4">
        {experienceData.map((item, index) => (
          <Collapsible
            key={item.id}
            open={activeTab === index}
            onOpenChange={() => setActiveTab(index)}
            className="border border-tech-light-navy rounded-md overflow-hidden"
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full flex justify-between items-center p-4 text-left", 
                  activeTab === index 
                    ? "bg-tech-navy/50 text-tech-light-blue border-b border-tech-light-navy" 
                    : "hover:bg-tech-navy/30"
                )}
              >
                <span className="font-semibold">{item.company}</span>
                {activeTab === index ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="p-4 bg-tech-navy/20">
                <div className="mb-1 flex flex-col">
                  <h3 className="text-xl font-semibold text-tech-lightest-slate">
                    {item.title} <span className="text-tech-light-blue">@ {item.company}</span>
                  </h3>
                  {item.location && <span className="text-tech-light-slate text-sm">{item.location}</span>}
                </div>
                
                <p className="text-tech-light-slate text-sm mb-4 font-mono">{item.period}</p>
                
                <ul className="space-y-2 mb-4">
                  {item.description.map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-tech-light-blue mr-2 mt-1">▹</span>
                      <span className="text-tech-light-slate">{desc}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.technologies.map((tech, i) => (
                    <span key={i} className="text-xs font-mono bg-tech-navy py-1 px-2 rounded text-tech-light-blue">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    );
  };

  // Desktop version - Tabs style experience
  const renderDesktopExperience = () => {
    return (
      <div className="flex flex-row gap-4">
        <div className="w-1/4 mb-4 md:mb-0 flex flex-col overflow-y-auto max-h-96 scrollbar-thin">
          {experienceData.map((item, index) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(index)} 
              className={cn(
                "py-3 px-4 text-left border-l-2 font-mono text-sm",
                activeTab === index 
                  ? "border-tech-light-blue text-tech-light-blue bg-tech-navy/30" 
                  : "border-tech-light-navy text-tech-light-slate hover:bg-tech-navy/20 hover:text-tech-light-blue"
              )}
            >
              {item.company}
            </button>
          ))}
        </div>
        
        <div className="w-3/4 bg-tech-navy/20 p-6 rounded-md glass animate-fade-in">
          <div className="mb-1 flex flex-col sm:flex-row sm:items-center justify-between">
            <h3 className="text-xl font-semibold text-tech-lightest-slate">
              {experienceData[activeTab].title} <span className="text-tech-light-blue">@ {experienceData[activeTab].company}</span>
            </h3>
            {experienceData[activeTab].location && <span className="text-tech-light-slate text-sm">{experienceData[activeTab].location}</span>}
          </div>
          
          <p className="text-tech-light-slate text-sm mb-4 font-mono">{experienceData[activeTab].period}</p>
          
          <ul className="space-y-2 mb-4">
            {experienceData[activeTab].description.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-tech-light-blue mr-2 mt-1">▹</span>
                <span className="text-tech-light-slate">{item}</span>
              </li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {experienceData[activeTab].technologies.map((tech, index) => (
              <span key={index} className="text-xs font-mono bg-tech-navy py-1 px-2 rounded text-tech-light-blue">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="experience" className="section-padding py-28">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center reveal">
          <span className="number-heading">04.</span>
          Expériences Professionnelles
          <span className="h-[1px] bg-tech-light-navy ml-4 flex-grow"></span>
        </h2>
        
        <div className="max-w-4xl mx-auto reveal">
          {isMobile ? renderMobileExperience() : renderDesktopExperience()}
        </div>
      </div>
    </section>
  );
};

export default Experience;
