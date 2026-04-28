import { useState } from 'react'

export default function TravelList() {
    const [viaggi, setViaggi] = useState([
        {
            id: 1,
            destinazione: "Atene & Santorini, Grecia",
            inizio: "2025-06-10",
            fine: "2025-06-20",
            partecipanti: [
                { id: 101, nome: "Giulia", cognome: "Ferretti", email: "giulia.ferretti@email.it", telefono: "333-1234567", CF: "FRRGLI90A41F205X" },
                { id: 102, nome: "Marco", cognome: "Bianchi", email: "marco.bianchi@email.it", telefono: "347-2345678", CF: "BNCMRC85M10H501Y" },
                { id: 103, nome: "Sofia", cognome: "Ricci", email: "sofia.ricci@email.it", telefono: "328-3456789", CF: "RCCSFO92E41L219Z" },
                { id: 104, nome: "Luca", cognome: "Moretti", email: "luca.moretti@email.it", telefono: "366-4567890", CF: "MRTLCU88P10G273W" },
            ]
        },
        {
            id: 2,
            destinazione: "Marrakech & Fes, Marocco",
            inizio: "2025-07-05",
            fine: "2025-07-13",
            partecipanti: [
                { id: 201, nome: "Chiara", cognome: "Gallo", email: "chiara.gallo@email.it", telefono: "380-7890123", CF: "GLLCHR91A41G224V" },
                { id: 202, nome: "Davide", cognome: "Martini", email: "davide.martini@email.it", telefono: "331-8901234", CF: "MRTDVD87R10H501K" },
                { id: 203, nome: "Federica", cognome: "Colombo", email: "federica.colombo@email.it", telefono: "345-9012345", CF: "CLMFRC93C41L219P" },
            ]
        }
    ]);

    return (
        <>
            {viaggi.map(viaggio => (
                <div key={viaggio.id}>
                    {viaggio.destinazione}, {viaggio.inizio}, {viaggio.fine}
                </div>
            ))} 
        </>
    )
}