// Attende che l'intera pagina HTML sia caricata prima di eseguire il codice
document.addEventListener('DOMContentLoaded', () => {

    // Seleziona gli elementi HTML con cui dobbiamo interagire
    const eventForm = document.getElementById('event-form');
    const scheduleContainer = document.getElementById('schedule-container');

    // Carica gli impegni salvati nella memoria del browser o crea un array vuoto
    let events = JSON.parse(localStorage.getItem('events')) || [];

    // Funzione per visualizzare gli impegni sulla pagina
    const displayEvents = () => {
        // Pulisce la lista attuale per non avere duplicati
        scheduleContainer.innerHTML = '<h2>I Miei Impegni</h2>';

        // Ordina gli impegni per data e ora di inizio
        const sortedEvents = events.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.startTime}`);
            const dateB = new Date(`${b.date}T${b.startTime}`);
            return dateA - dateB;
        });

        // Crea un elemento HTML per ogni impegno e lo aggiunge alla pagina
        sortedEvents.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.classList.add('event-card', event.type); // Aggiunge le classi CSS

            // Formatta la data per una migliore leggibilità
            const eventDate = new Date(`${event.date}T00:00:00`);
            const formattedDate = eventDate.toLocaleDateString('it-IT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

            eventCard.innerHTML = `
                <h3>${event.description}</h3>
                <p><strong>Data:</strong> ${formattedDate}</p>
                <p><strong>Orario:</strong> ${event.startTime} - ${event.endTime}</p>
                <p><strong>Tipo:</strong> ${event.type.charAt(0).toUpperCase() + event.type.slice(1)}</p>
            `;
            scheduleContainer.appendChild(eventCard);
        });
    };

    // Gestisce l'invio del modulo per aggiungere un nuovo impegno
    eventForm.addEventListener('submit', (e) => {
        // Impedisce alla pagina di ricaricarsi quando si preme il pulsante
        e.preventDefault();

        // Raccoglie i valori dai campi del modulo
        const newEvent = {
            date: document.getElementById('event-date').value,
            startTime: document.getElementById('start-time').value,
            endTime: document.getElementById('end-time').value,
            type: document.getElementById('event-type').value,
            description: document.getElementById('event-description').value
        };

        // Aggiunge il nuovo impegno all'array
        events.push(newEvent);

        // Salva l'array aggiornato nella memoria del browser
        localStorage.setItem('events', JSON.stringify(events));

        // Aggiorna la visualizzazione degli impegni
        displayEvents();

        // Resetta il modulo per un nuovo inserimento
        eventForm.reset();
    });

    // Mostra gli impegni esistenti al primo caricamento della pagina
    displayEvents();
});