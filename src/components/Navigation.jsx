export default function Navigation(props) {

    const highlighted = {
        // backgroundColor: '#BC002D',
        color: '#BC002D',
        // textDecorationLine: 'underline'
    }

    const navList = props.pages.map((page, i, arr) => (
        <li 
            key = {i}
            onClick={() => {props.changePage(page)}} 
            style={{
                ...(props.currentPage === page && highlighted),
            }}
            >{page} 
        </li>
    ))

    return (
        <>
            <section className="navigation">
                <ul>
                    {navList}
                </ul>
            </section>
        </>
    )
}