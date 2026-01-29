import './BgC.css'

const BgC = () => {
    const txt_fn = 'Lesson1 n Hw1'
    const txt = () => {
        console.log(txt_fn);
    }
    return <>
    <button className='txt' onClick={txt}>click me</button>
    </>
}
export default BgC