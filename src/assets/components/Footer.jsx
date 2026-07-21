import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Company */}
                <div className="footer-box">
                    <h2>Electronics Care</h2>
                    <p>
                        We provide the best maintenance and repair services for your  Home Appliances
                        with quality and trust.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-box">
                    <h2>Quick Links</h2>

                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/">About</a></li>
                        <li><a href="/">Contact</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-box">
                    <h2>Contact</h2>

                    <p>Email :uk84006800@.com</p>
                    <p>Phone : +91 7991432709</p>
                    <p>Location : Kanpur, India</p>
                </div>

            </div>

            <hr />

            <p className="copyright">
                © 2026 Electronics Care. All Rights Reserved.
            </p>

        </footer>
    );
}

export default Footer;