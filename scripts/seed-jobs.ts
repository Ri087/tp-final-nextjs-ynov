const TOKEN = process.env.PRISMIC_API_KEY!;
const REPO = "tp-final-ynov-nextjs";

const jobs = [
  {
    uid: "developpeur-react-senior",
    title: "Développeur React Senior",
    date: "2026-03-20",
    technologies: ["React", "TypeScript", "Next.js"],
    description: "Nous recherchons un développeur React Senior pour rejoindre notre équipe produit. Vous travaillerez sur une application SaaS utilisée par des milliers d'utilisateurs.",
  },
  {
    uid: "fullstack-node-vue",
    title: "Développeur Fullstack Node.js / Vue.js",
    date: "2026-03-18",
    technologies: ["Node.js", "Vue.js", "PostgreSQL"],
    description: "Poste fullstack au sein d'une startup fintech en forte croissance. Vous développerez des fonctionnalités de bout en bout.",
  },
  {
    uid: "dev-python-data",
    title: "Développeur Python Data Engineering",
    date: "2026-03-15",
    technologies: ["Python", "Apache Spark", "AWS"],
    description: "Rejoignez notre équipe data pour construire et maintenir nos pipelines de données traitant des millions d'événements par jour.",
  },
  {
    uid: "dev-mobile-react-native",
    title: "Développeur Mobile React Native",
    date: "2026-03-14",
    technologies: ["React Native", "TypeScript", "Firebase"],
    description: "Développez notre application mobile cross-platform utilisée dans le domaine de la santé connectée.",
  },
  {
    uid: "devops-kubernetes",
    title: "Ingénieur DevOps Kubernetes",
    date: "2026-03-12",
    technologies: ["Kubernetes", "Docker", "Terraform", "AWS"],
    description: "Vous serez responsable de notre infrastructure cloud et de la mise en place de pipelines CI/CD robustes.",
  },
  {
    uid: "dev-java-spring",
    title: "Développeur Java Spring Boot",
    date: "2026-03-10",
    technologies: ["Java", "Spring Boot", "PostgreSQL"],
    description: "Intégrez une équipe de 8 développeurs travaillant sur un ERP métier pour le secteur de la logistique.",
  },
  {
    uid: "frontend-angular",
    title: "Développeur Frontend Angular",
    date: "2026-03-08",
    technologies: ["Angular", "TypeScript", "RxJS"],
    description: "Participez au développement d'une plateforme de gestion de projets utilisée par des entreprises du CAC 40.",
  },
  {
    uid: "dev-golang-microservices",
    title: "Développeur Go Microservices",
    date: "2026-03-06",
    technologies: ["Go", "gRPC", "Docker", "Kubernetes"],
    description: "Concevez et développez des microservices haute performance pour notre plateforme de streaming temps réel.",
  },
  {
    uid: "dev-rust-systeme",
    title: "Développeur Rust Système",
    date: "2026-03-04",
    technologies: ["Rust", "WebAssembly", "Linux"],
    description: "Travaillez sur un moteur de calcul distribué en Rust pour des applications de simulation industrielle.",
  },
  {
    uid: "dev-php-laravel",
    title: "Développeur PHP Laravel",
    date: "2026-03-02",
    technologies: ["PHP", "Laravel", "MySQL", "Redis"],
    description: "Maintenez et faites évoluer une marketplace e-commerce traitant plus de 10 000 commandes par jour.",
  },
  {
    uid: "data-scientist-ml",
    title: "Data Scientist Machine Learning",
    date: "2026-02-28",
    technologies: ["Python", "TensorFlow", "scikit-learn", "AWS"],
    description: "Développez des modèles de machine learning pour la détection de fraude dans le secteur bancaire.",
  },
  {
    uid: "dev-flutter-mobile",
    title: "Développeur Flutter Mobile",
    date: "2026-02-25",
    technologies: ["Flutter", "Dart", "Firebase"],
    description: "Créez des applications mobiles élégantes pour une startup dans le domaine du sport et du bien-être.",
  },
];

async function createDocument(job: (typeof jobs)[0]) {
  const body = {
    title: job.title,
    type: "job_opening",
    uid: job.uid,
    lang: "fr-fr",
    data: {
      title: job.title,
      date: job.date,
      technologies: job.technologies.map((tech) => ({
        technology: tech,
      })),
      description: [
        {
          type: "paragraph",
          text: job.description,
          spans: [],
        },
      ],
    },
  };

  const res = await fetch("https://migration.prismic.io/documents", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "x-api-key": TOKEN,
      "Content-Type": "application/json",
      repository: REPO,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`Erreur pour ${job.uid}: ${res.status} - ${text}`);
    return false;
  }

  console.log(`Créé: ${job.title}`);
  return true;
}

async function seed() {
  for (const job of jobs) {
    await createDocument(job);
  }
  console.log("Terminé !");
}

seed().catch(console.error);
