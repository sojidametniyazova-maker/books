import './form.css'

function Register() {
    const [show, setShow] = useState(false)

    return (
        <div>
            {show && (
                <form>
                    <h1 style={{fontSize:35}}>X</h1>
                    <input className='inp1' type="text" placeholder='name' />
                    <input className='inp1' type="text" placeholder='author' />
                    <input className='inp1' type="text" placeholder='img url' />
                    <input className='desc' type="text" placeholder='descreption' />
                </form>
            )}
        </div>
    )
}