export default function Experience1() {
    return (
        <>
        <h4 style={{ display: "flex" }}>Développeur Java de Janvier 2021 - Mars 2022</h4>
            <div>
                <div style={{ display: "flex", gap: "5px" }}>
                    <p style={{ textDecoration: "underline" }}>Projet :</p>
                    <p> CEMEDI Tamatave</p>
                </div>
                <div style={{ flexDirection:'column', gap: "5px",  textAlign: 'left' }}>
                    <p style={{ textDecoration: "underline" }}>Missions et responsabilités :</p>
                    <p>  Contexte général : Mise en place d’une application pour la gestion d’un dispensaire portuaire</p>
                </div>
                <ul style={{ textAlign: 'left'}}>
                    <li> Concevoir, développer et maintenir les applications web</li>
                    <li> Assurer la maintenance et l'évolution des applications en fonction des besoins métiers.</li>
                    <li> Participer à la documentation technique et au transfert de connaissances avec l’équipe.</li>
                </ul>
                <div style={{ flexDirection:'column', gap: "5px",  textAlign: 'left' }}>
                    <p style={{ textDecoration: "underline" }}>Environnements techniques : </p>
                    <p> JEE, PostgreSQL, JBoss, Gitlab, méthode Agile, Jira.</p>
                </div>
            </div>
        </>
    );

}