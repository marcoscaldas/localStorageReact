export default function UsuarioList({ usuarios, onEditar, onExcluir}){

    if(usuarios.length === 0){
        return <p>Nenhum usuário cadastrado</p>
    }

    return(

        <ul style={{ listStyle: "none", padding: 0 }}>

            {usuarios.map((user)=> ( 

              <li
                key={user.id}
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    border: "1px solid #ccc",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "6px"
                }}
              >
                <div>
                    <strong>{user.nome}</strong>
                    <p>{user.email}</p>
                </div>
                <div>
                    <button onClick={()=> onEditar(user)}>Editar</button>
                    <button onClick={()=> onExcluir(user.id)}>Excluir</button>
                </div>
                </li>
            ))}
        </ul>
    );
}