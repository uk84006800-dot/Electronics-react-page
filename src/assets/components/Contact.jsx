import React from "react";
import "./Contact.css";

function Contact() {
    return (
        <div className="contactcontainer">

            <h2>Contact Us</h2>

            <form className="contactform">

                <label htmlFor="name">Full Name</label>
                <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                />
                <br />
                <br />

                <label htmlFor="email">Email Address</label>
                <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                />
                <br />
                <br />
                <label htmlFor="phone">Phone Number</label>
                <input
                    type="tel"
                    id="phone"
                    placeholder="Enter your phone number"
                />
                <br />
                <br />
                <label htmlFor="message">Message</label>
                <textarea
                    id="message"
                    rows="5"
                    placeholder="Enter your message"
                ></textarea>
                <br />
                <br />

                <button type="submit">Submit</button>

            </form>

        </div>
    );
}

export default Contact;