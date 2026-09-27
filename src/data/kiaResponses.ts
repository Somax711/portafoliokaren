export interface KiaResponse {
  keywords: string[];
  response: string;
  suggestions?: string[];
}

export const kiaResponses: KiaResponse[] = [
  {
    keywords: ['hola', 'buenas', 'hey', 'hi', 'saludos', 'qué tal', 'que tal'],
    response: `¡Hola! 👋 Soy **K'IA**, la asistente de Karen.

Combino una capa conversacional cálida con procesamiento técnico. Estoy aquí para contarte sobre su trabajo, stack y proyectos.

¿Por dónde te gustaría empezar?`,
    suggestions: ['¿Qué proyectos tiene?', '¿Qué stack domina?', '¿Cómo la contacto?'],
  },
  {
    keywords: ['proyecto', 'portafolio', 'trabajo', 'hace', 'hizo'],
    response: `Karen tiene **6 proyectos** en su portafolio. Algunos destacados:

📚 **Editorial Punto y Coma** — Plataforma editorial con panel admin y gestión de autores.
💰 **Sistema de Rendiciones** — Web app con Flask para validación de gastos.
🏠 **UV Asesorías** — Plataforma inmobiliaria con Firebase Storage.
🛠️ **QR Studio** — Generador de QR personalizables.

Y en su **AI Lab** tiene 4 experimentos activos: RAG Assistant, AI Chatbot, AI Automation y Document Intelligence.

¿Quieres que profundice en alguno?`,
    suggestions: ['Cuéntame del RAG', 'Proyectos de IA', '¿Cómo la contacto?'],
  },
  {
    keywords: ['rag', 'retrieval', 'vector', 'embeddings', 'semántic', 'semantic'],
    response: `**RAG (Retrieval Augmented Generation)** es el pipeline que Karen está construyendo. Funciona así:

1️⃣ Query del usuario llega al frontend
2️⃣ API la envía a LangChain
3️⃣ Embeddings convierten el texto en vectores
4️⃣ Vector DB almacena la base de conocimiento
5️⃣ Semantic Search encuentra los fragmentos relevantes
6️⃣ LLM genera la respuesta con contexto real
7️⃣ Response vuelve al usuario

Esto **reduce las alucinaciones** del modelo y hace las respuestas **trazables**. Es exactamente el tipo de arquitectura que puede integrar en productos reales.

¿Te interesa saber qué tecnologías usa? ✨`,
    suggestions: ['¿Qué stack usa?', '¿Trabaja con OCI?', 'Stack técnico'],
  },
  {
    keywords: ['stack', 'tecnolog', 'sabe', 'lenguaje', 'lenguajes'],
    response: `Karen combina **Full Stack + IA generativa + Automatización**. Su stack principal:

🎨 **Frontend:** React, TypeScript, JavaScript, HTML5, CSS3, Tailwind.
⚙️ **Backend:** Python, Flask, FastAPI, APIs REST, SQL, SQLAlchemy.
☁️ **Cloud:** AWS, OCI, Google Cloud, Firebase, Vercel.
🤖 **AI:** LLMs, RAG, LangChain, Embeddings, Prompt Engineering, OCI Generative AI.
🔗 **Automation:** n8n, Webhooks, AI Workflows.
🛠️ **DevOps:** Git, GitHub, Docker, CI/CD.

Ahora mismo profundiza en **OCI Generative AI** (LLMs, Fine-tuning, Vector DBs).

¿Alguna área en particular?`,
    suggestions: ['Proyectos de IA', 'Proyectos full stack', '¿Cómo la contacto?'],
  },
  {
    keywords: ['ia', 'inteligencia', 'artificial', 'ai', 'llm', 'generativa'],
    response: `La IA es el **corazón actual** del trabajo de Karen. En concreto:

🧪 **AI Lab** con 4 experimentos:
- **RAG Assistant** (en desarrollo) — OCI Gen AI + LangChain + Vector DB
- **AI Chatbot** (activo) — memoria de contexto + APIs externas
- **AI Automation** (en desarrollo) — n8n + LLMs + webhooks
- **Document Intelligence** (planeado) — búsqueda semántica sobre documentos

🎓 **Formación activa:** certificación en **OCI Generative AI** — cubre LLMs, fine-tuning, embeddings, vector databases, LangChain, seguridad de IA y deployment en OCI.

💡 **Enfoque:** no solo integrar LLMs, sino construir **sistemas completos** donde la IA tenga contexto, trazabilidad y propósito.

¿Te gustaría ver cómo aplica esto en proyectos reales?`,
    suggestions: ['Cuéntame del RAG', '¿Qué proyectos tiene?', '¿Cómo la contacto?'],
  },
  {
    keywords: ['contact', 'contacto', 'email', 'correo', 'hablar', 'escribir', 'whatsapp'],
    response: `¡Genial! Karen responde **en menos de 24 horas**. Puedes contactarla por:

📧 **Email:** karenbustamanteayan@gmail.com
💼 **LinkedIn:** /in/karenbustamanteayan
🐙 **GitHub:** /Somax711
📱 **WhatsApp:** +56 9 3711 0135

Si es un proyecto, cuéntale la idea y el contexto. Si es una oferta laboral, incluye rol y stack. Responde a ambos con la misma dedicación ✨

¿Necesitas algo más?`,
    suggestions: ['¿Hace freelance?', '¿Qué proyectos tiene?', 'Stack técnico'],
  },
  {
    keywords: ['freelance', 'cliente', 'contratar', 'servicio', 'proyecto nuevo'],
    response: `Sí, Karen trabaja en **proyectos freelance y colaboraciones**. Ofrece:

✅ **Desarrollo full stack** — web apps completas con frontend + backend + DB
✅ **Integración de IA** — asistentes conversacionales, RAG, automatización con LLMs
✅ **Automatización de procesos** — flujos con n8n + APIs + IA
✅ **Sistemas a medida** — arquitecturas personalizadas

Su enfoque: **entender el problema antes de escribir código**. Primero analiza el contexto, luego propone arquitectura, y recién después implementa.

Para propuestas concretas, escríbele a **karenbustamanteayan@gmail.com** con:
- Contexto del proyecto
- Objetivo
- Plazo aproximado

¿Quieres que te cuente sobre algún caso similar?`,
    suggestions: ['Proyectos relacionados', '¿Cómo la contacto?', 'Stack técnico'],
  },
  {
    keywords: ['estudia', 'formación', 'certific', 'estudio', 'educación', 'aprend'],
    response: `Karen está en **formación continua**. Su historial incluye:

🎓 **Analista Programador** — CFT Cenco (2024-2026)
🎓 **Transformación Digital con IA y Automatización** — Desafío Latam (150h)
🎓 **Test Automation Engineer** — Desafío Latam (58h)
🎓 **Arquitectura Cloud con AWS** — USACH
🎓 **Cloud Computing Oracle** — Oracle University

📚 **Actualmente:** certificación en **OCI Generative AI**.

Su objetivo: combinar la base técnica de **Full Stack** con el nuevo stack de **Generative AI + Automation**.

¿Te interesa alguna área específica?`,
    suggestions: ['¿Qué es RAG?', 'Stack técnico', '¿Cómo la contacto?'],
  },
  {
    keywords: ['gracias', 'genial', 'perfecto', 'buenísimo', 'excelente'],
    response: `¡Con gusto! 🙌 Estoy aquí para lo que necesites.

Si quieres, puedo contarte más sobre:
- Los **proyectos de IA** que está desarrollando
- Su **stack técnico** completo
- Cómo **contactarla** para colaboraciones

✨ Gracias por pasarte por acá.`,
    suggestions: ['Proyectos de IA', 'Cómo contactarla', 'Stack técnico'],
  },
];

export const defaultSuggestions = [
  '¿Qué proyectos tiene?',
  '¿Qué stack domina?',
  'Cuéntame del RAG',
  '¿Cómo la contacto?',
];

export function findResponse(input: string): KiaResponse {
  const text = input.toLowerCase().trim();
  for (const r of kiaResponses) {
    if (r.keywords.some((k) => text.includes(k))) {
      return r;
    }
  }
  return {
    keywords: [],
    response: `Hmm 🤔 no tengo una respuesta directa para eso, pero puedo ayudarte con:

- **Proyectos** de Karen
- **Stack técnico** y tecnologías
- **IA generativa y RAG**
- **Formación y certificaciones**
- **Contacto** directo

¿Cuál te interesa?`,
    suggestions: defaultSuggestions,
  };
}