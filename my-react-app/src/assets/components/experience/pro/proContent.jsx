import Experience1 from "./contentpro/exp1";
import Experience2 from "./contentpro/exp2";
import Experience3 from "./contentpro/exp3";

export default function ProContent() {
    return (
        <>
        <div style={{ backgroundColor: '#2a07c5ff', padding: '10px', borderRadius: '5px', marginTop: '10px' }}>
            <h3 style={{ textAlign: 'left' , textDecoration: "underline"}}>Professionnel</h3>
            <Experience1 />
            <Experience2 />
            <Experience3 />
        </div>
            
        </>
    );
}
