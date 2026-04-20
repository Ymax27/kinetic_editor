import "./App.css";
import NavBar from "./components/NavBar.jsx";
import SideConten from "./components/SideConten.jsx";
import CodeEditor from "./components/CodeEditor.jsx";
import Button from "./components/Button.jsx";
import { LuChevronsLeftRight } from "react-icons/lu";
import Footer from "./components/Footer.jsx";
import { useRef, useState } from "react";
import axios from "axios";



function App() {
  const editorRef = useRef(null);   // Référence vers l'instance de l'éditeur
  const[loading, setLoading] = useState(false)
  const[resultat, setResultat] = useState(null)
  const[language, setLanguage] = useState("")

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);

    
  };
  
  const [code, setCode] = useState('// saisissez votre code ici');

  const handleCodeChange = (nouveauCode) => {
    setCode(nouveauCode);
    // vous pouvez aussi utiliser le code directement ici
  };

  function afficher(){
  switch (language) {
      case "python":
        return "py";

      case "java":
        return "java";

      case "c":
        return "c";

      case "php":
        return "php";

      case "javascript":
        return "js";

      default:
        return "";
    }
  };
  
  // Cette fonction est appelée quand l'éditeur est monté
  function handleEditorDidMount(editor) {
    editorRef.current = editor;   // On garde la référence
    console.log('Éditeur monté !');
  }

  // Fonction pour récupérer le code actuel
  async function recupererLeCode() {
    if (editorRef.current) {
      const code = editorRef.current.getValue();
      console.log('Code récupéré :', code);
      
      // ou l'envoyer au serveur, le sauvegarder, etc.
      return code;
    } else {
      console.warn("L'éditeur n'est pas encore monté");
    }
  }

  // On marque la fonction comme "async"
  const envoyerEtAnalyser = async () => {
    const codeActuel = recupererLeCode(); // Ta fonction actuelle
    
    // 1. On active un état de chargement (optionnel mais recommandé)
    setLoading(true); 
  
    try {
      // 2. On attend ("await") la réponse du serveur
      // axios.post envoie les données à l'URL de ton FastAPI
      const reponse = await axios.post('http://localhost:8000/analyze', {
        language: language,
        code: code
      });
    
      // 3. Une fois reçu, on traite les données
      console.log("Résultat de l'analyse :", reponse.data);

      setResultat(reponse.data); // On stocke ça dans un state React
    
    } catch (erreur) {
      // 4. Si le serveur est éteint ou s'il y a une erreur réseau
      console.error("Impossible de joindre le backend :", erreur);
      alert("Le serveur FastAPI ne répond pas.");
    } finally {
      // 5. Quoi qu'il arrive, on arrête le chargement
      setLoading(false);
    }
  };

  return (
    <div>
      <NavBar  language={language} handleLanguageChange={handleLanguageChange} />
      <div className="flex flex-row max-md:flex-col mt-12 bg-[#131313]">

        <div className="flex-1 min-w-0 border-r max-md:border-r-0 max-md:border-b max-md:border-gray-300 h-screen relative">

          <div className=" bg-[#131313] p-2 pl-7 gap-1 sticky top-12 z-20 w-full flex justify-between pr-4">
            <div className=" bg-[#0c0c0c] flex items-center w-fit gap-2 px-2 py-1 border-t border-t-solid border-t-[#9fcafd] cursor-pointer">
              <LuChevronsLeftRight color="#9fcafd" />
              <p className="text-white/60">main.{afficher()}</p>
            </div>

            <Button handleClick={envoyerEtAnalyser}/>

          </div>


          <CodeEditor handleEditorMount={handleEditorDidMount}  language={language} onCodeChange={handleCodeChange}/>
        </div>
        <div className="h-full flex-1 min-w-0  overflow-auto">
          <SideConten iaResponse={resultat} />
        </div>
      </div>
      <Footer/>
    </div>
  );
  
}

export default App;