//import Login from "./components/props/Login.jsx"
//import Login from "./components/state/Login.jsx"
//import Login from "./components/CSS/Login.jsx"
//import Login from "./components/tailwind/Login.jsx"
//import PessoaFisica from "./components/cadastro/PessoaFisica.jsx";
//import PessoaJuridica from "./components/cadastro/PessoaJuridica.jsx";
//import Login from "./components/antd/Login.jsx"
//import PessoaFisica from "./components/cadastro/PessoaFisica.jsx";
//import PessoaFisica from "./components/antd/PessoaFisica.jsx";
//import PessoaFisica from "./components/cadastro/PessoaFisica";
//import PessoaForm from "./components/cadastrapessoa/PessoaForm.jsx"
//import PessoaForm from "./components/cadastrapessoa/PessoaFormOO.jsx"
//import PessoaForm from "./components/cadastrapessoa/PessoaFormOO.jsx"

// App.jsx
import { BrowserRouter as Router, Link } from "react-router-dom";
import AppRoutes from "./routes/AppRoutesBack";

function App() {
  return (
    <Router>
      <div style={{ padding: 20 }}>
        <h1>CRUD Pessoas (PF e PJ)</h1>
        <div style={{ marginBottom: 16 }}>
          <Link to="/pf">
            <button>PF</button>
          </Link>
          <Link to="/pj">
            <button>PJ</button>
          </Link>
        </div>
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
