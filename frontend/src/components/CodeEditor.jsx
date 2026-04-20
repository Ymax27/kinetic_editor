import Editor from "@monaco-editor/react";

function CodeEditor({handleEditorMount, language, onCodeChange}) {

  const handleEditorChange = (valeur) => {
    // envoie la nouvelle valeur au parent
    if (onCodeChange) {
      onCodeChange(valeur);
    }
  };

  return (
    <Editor
      onMount={handleEditorMount}
      height="100%"
      defaultLanguage={"python"}
      language={language}
      defaultValue="# Commencez à taper votre code ici..."
      theme="vs-dark"
       onChange={handleEditorChange}
    />
  );
}


export default CodeEditor;
