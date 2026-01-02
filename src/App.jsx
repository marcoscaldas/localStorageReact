import { useState, useEffect } from "react";
import UsuarioForm from "./components/UsuarioForm";
import UsuarioList from "./components/UsuarioList";
import { styles } from "./styles/styles";

export default function App(){

   

    // SOMENTE EM MEMORIA
    // const [usuarios, setUsuarios] = useState([]);

    // useEffect(()=>{
    //     const dadosSalvos = localStorage.getItem('usuarios');

    //     if(dadosSalvos){
    //         setUsuarios(JSON.parse(dadosSalvos))
    //     }
    // }, []);


    // COM PERSISTENCIA
    const [usuarios, setUsuarios] = useState(()=>{
        const dadosSalvos = localStorage.getItem('usuarios');
        return dadosSalvos ? JSON.parse(dadosSalvos): [];
    });

    const [usuarioEmEdicao, setUsuarioEmEdicao] = useState(null);

    useEffect(()=>{
        localStorage.setItem('usuarios', JSON.stringify(usuarios))
    }, [usuarios]);


    function salvarUsuario(usuario){

        if(usuarioEmEdicao){

            const listaAtualizada = usuarios.map((u)=>
                u.id === usuarioEmEdicao ? usuario : u
            );

            setUsuarios(listaAtualizada);
            setUsuarioEmEdicao(null)

        }else{
            setUsuarios([...usuarios, usuario])
        }
    }

    function editarUsuario(usuario){
        setUsuarioEmEdicao(usuario.id)
    }

    function excluirUsuario(id){
        const confirmacao = confirm('Tem certeza que deseja excluir?');
        if(!confirmacao) return;

        const novaLista = usuarios.filter((u)=> u.id !== id);
        setUsuarios(novaLista);
    }

    return(

        <div style={styles.container}>

            <h1>CRUD com LocalStorage Persistente</h1>

        < UsuarioForm        
            onSalvar={salvarUsuario}
            usuarioEmEdicao={
                usuarioEmEdicao
                ? usuarios.find((u) => u.id === usuarioEmEdicao)
                : null
            }        
        />

        <UsuarioList
            usuarios={usuarios}
            onEditar={editarUsuario}
            onExcluir={excluirUsuario}
        />
        </div>
    )
}

