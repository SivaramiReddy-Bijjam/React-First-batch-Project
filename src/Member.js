export function Member({name, location}) {
    return (
        <div className="member-card">
            <h2>{name}</h2>
            <p>{location}</p>
        </div>
    );
}