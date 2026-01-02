import { useState, useEffect } from "react";

export default function UsuarioForm({ onSalvar, usuarioEmEdicao }){

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");

   // useEffect((usuarioEmEdicao)=>{// estava com usuarioEmEdicao no lugar errado
   
    useEffect(()=>{

        if(usuarioEmEdicao){
            setNome(usuarioEmEdicao.nome);
            setEmail(usuarioEmEdicao.email);
        }
    }, [usuarioEmEdicao])

    function handleSubmit(e){

        e.preventDefault();

        if(!nome.trim() || !email.trim()){
            alert('Preencha todos os campos');
            return;
        }

        onSalvar({
            id: usuarioEmEdicao?.id || Date.now(),
            nome,
            email
        })

        setNome("");
        setEmail("")

    }
    return(

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: '10px'}}>

            <input            
                type="text"
                placeholder="Nome"
                value={nome}
                onChange={(e)=> setNome(e.target.value)}            
            />

            <input            
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}            
            />

            <button type="submit">                
                {usuarioEmEdicao ? "Atualizar": "Cadastrar"}
            </button>
        </form>
    );
}