import './Cards.css'

function Cards({img, name, by, about }) {
    return (
        <div className="otadiv">
           <div className="div4">
                <div className="div3">
                    <img
                        className='img'
                        src={img}
                        alt=""
                    />
                </div>
                <div className="div2">
                    <h2 className="Name">{name}</h2>
                    <p className="by">{by}</p>
                    <p className="about">{about}</p>
                </div>
            </div>
        </div>
    )
}

export default Cards