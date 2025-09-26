
const personajes = {
    geralt: {
        nombre: "Geralt de Rivia",
        apodo: "El Lobo Blanco",
        ocupacion: "Brujo (Witcher)",
        habilidades: [
            "Esgrima superior",
            "Maestría en las Señales (magia básica)",
            "Alquimia y creación de pociones",
            "Fuerza, velocidad y resistencia sobrehumanas"
        ],
        descripcion: "El protagonista de la saga. Un brujo mutado de la Escuela del Lobo. Es conocido por ser un cazador de monstruos y por su gran habilidad en el combate. Su destino está intrínsecamente ligado a Ciri."
    },
    ciri: {
        nombre: "Cirilla Fiona Elen Riannon",
        apodo: "La Leona de Cintra",
        ocupacion: "Bruja en entrenamiento, Princesa de Cintra",
        habilidades: [
            "Habilidad latente de la Sangre Antigua (teletransportación y manipulación del espacio-tiempo)",
            "Esgrima rápida",
            "Alta resistencia y agilidad"
        ],
        descripcion: "Una de las figuras centrales de la historia. Es la hija adoptiva de Geralt y Yennefer, y heredera de un poder ancestral conocido como la Sangre Antigua. Es la fugitiva principal del juego, perseguida por la Cacería Salvaje."
    },
    yennefer: {
        nombre: "Yennefer de Vengerberg",
        apodo: "Yen",
        ocupacion: "Hechicera",
        habilidades: [
            "Magia elemental y de invocación",
            "Teletransportación",
            "Maestría en hechizos poderosos"
        ],
        descripcion: "Una poderosa hechicera y el principal interés amoroso de Geralt. Famosa por su belleza, su temperamento volátil y su fuerte personalidad. Actúa como una figura materna para Ciri y es fundamental en la búsqueda de esta."
    },
    vesemir: {
        nombre: "Vesemir",
        apodo: "El maestro de brujos",
        ocupacion: "Brujo y maestro de la Escuela del Lobo",
        habilidades: [
            "Gran conocimiento de la historia de los brujos",
            "Habilidad en esgrima y combate",
            "Maestría en la forja y la alquimia"
        ],
        descripcion: "El brujo más anciano de Kaer Morhen y una figura paterna para Geralt. Sirve como mentor y guía para los jóvenes brujos. Su sabiduría y experiencia son invaluables."
    },
    triss: {
        nombre: "Triss Merigold",
        apodo: "La decimocuarta del monte",
        ocupacion: "Hechicera",
        habilidades: [
            "Magia de curación",
            "Magia elemental",
            "Invocación de criaturas mágicas"
        ],
        descripcion: "Una talentosa hechicera y amiga cercana de Geralt. Es miembro de la Logia de Hechiceras. Es conocida por su cabello rojo brillante y su naturaleza compasiva. En la historia, su relación con Geralt es compleja."
    },
    eredin: {
        nombre: "Eredin Bréacc Glas",
        apodo: "Rey de la Cacería Salvaje",
        ocupacion: "Monarca de los Aen Elle, líder de la Cacería Salvaje",
        habilidades: [
            "Liderazgo militar",
            "Control sobre la Cacería Salvaje (los jinetes espectrales)",
            "Habilidades de combate y teletransportación"
        ],
        descripcion: "El principal antagonista del juego. Es el rey de la Cacería Salvaje, un grupo de elfos de otro mundo que persiguen a Ciri para usar su poder para sus propios fines. Es un adversario formidable y despiadado."
    }
}

function Carousel() {
    return (
        <div className="carousel-container">
            <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="5" aria-label="Slide 6"></button>
                </div>

                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/public/img/geralt.jpg" className="d-block w-100" alt="Imagen 1" />
                    </div>
                    <div className="carousel-item">
                        <img src="/public/img/yennefer.jpg" className="d-block w-100" alt="Imagen 2" />
                    </div>
                    <div className="carousel-item">
                        <img src="/public/img/ciri.jpg" className="d-block w-100" alt="Imagen 3" />
                    </div>
                    <div className="carousel-item">
                        <img src="/public/img/triss.jpg" className="d-block w-100" alt="Imagen 4" />
                    </div>
                    <div className="carousel-item">
                        <img src="/public/img/vesemir.jpg" className="d-block w-100" alt="Imagen 5" />
                    </div>
                    <div className="carousel-item">
                        <img src="/public/img/eredin.jpg" className="d-block w-100" alt="Imagen 6" />
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Anterior</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Siguiente</span>
                </button>
            </div>
        </div>
    )
}

function Gallery() {
    return (
        <Carousel />
    )
}

function BiosInfo({ index }) {
    return (
        <div className="card-body">
            <h4>Personaje {index}</h4>
            <h5 className="card-title">{personajes[Object.keys(personajes)[index - 1]].nombre}</h5>
            <h6 className="card-subtitle mb-2 text-muted">Apodo: {personajes[Object.keys(personajes)[index - 1]].apodo}</h6>
            <h6 className="card-subtitle mb-2 text-muted">Ocupación: {personajes[Object.keys(personajes)[index - 1]].ocupacion}</h6>
            <p className="card-text">{personajes[Object.keys(personajes)[index - 1]].descripcion}</p>
            <h6>Habilidades:</h6>
            <ul>
                {personajes[Object.keys(personajes)[index - 1]].habilidades.map((habilidad, idx) => (
                    <li key={idx}>{habilidad}</li>
                ))}
            </ul>
        </div>
    )
}

function Bios() {
    const [index, setIndex] = React.useState(0);

    const newIndex = () => {
        const randomIndex = Math.floor(Math.random() * 6) + 1;
        setIndex(randomIndex)
    }

    const nextIndex = () => {
        setIndex((prevIndex) => {
            return prevIndex >= 6 ? 1 : prevIndex + 1;
        })
    }

    const prevIndex = () => {
        setIndex((prevIndex) => {
            return prevIndex <= 1 ? 6 : prevIndex - 1;
        })
    }

    if (index >= 1 && index <= 6) {
        return (
            <div className="bio-container">
                <div className="card">
                    <BiosInfo index={index} />
                    <button className="btn btn-primary me-2" onClick={prevIndex}>Anterior</button>
                    <button className="btn btn-primary" onClick={nextIndex}>Siguiente</button>
                </div>
            </div>
        )
    }
    return (
        <div className="bio-container">
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Haz click en el botón para ver una biografía aleatoria</h5>
                    <button className="btn btn-primary" onClick={newIndex}>Mostrar biografía</button>
                </div>
            </div>
        </div>
    )
}

function Title(seccion) {
    return (
        <h1 className="text-center page-title">Bienvenido a {seccion.seccion} </h1>
    )
}

function App() {
    return (
        <div className="app-container">
            <div className="container mt-5">
                <Title seccion="la galeria de personajes de The Witcher 3" />
                <Gallery />
                <Title seccion="las biografias de los personajes" />
                <Bios />
            </div>
        </div>
    )
}

ReactDOM.render(<App />, document.getElementById("root"))