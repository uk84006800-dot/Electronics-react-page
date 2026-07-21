import "./Product.css";

function Product() {
    return (
        <section className="product">

            <h1>Our Services</h1>

            <div className="card-container">

                <div className="card">
                    <img src="new page\src\images.jpg" alt="Service" />
                    <h2>Air Condition Repair</h2>
                    <p>Best Air condition repair service .</p>
                    <button>Read More</button>
                </div>

                <div className="card">
                    <img src="https://via.placeholder.com/300x200" alt="Service" />
                    <h2>Washing Machine</h2>
                    <p>Professional washing Machine service.</p>
                    <button>Read More</button>
                </div>

                <div className="card">
                    <img src="https://via.placeholder.com/300x200" alt="Service" />
                    <h2>Frize</h2>
                    <p>Premium quality Frize repairing.</p>
                    <button>Read More</button>
                </div>

            </div>

        </section>
    );
}

export default Product;