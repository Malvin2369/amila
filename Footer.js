export function initFooter(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    root.innerHTML = `
    <footer class="main-footer">
        <div class="footer-grid">
            <div class="footer-section brand-info">
                <h2 class="footer-logo">AMILA</h2>
                <p><i class="fas fa-map-marker-alt"></i> Plot No 1 Golden Highway, Johannesburg South</p>
                <p><i class="fas fa-envelope"></i> roofxtechnologies@gmail.com</p>
                <div class="social-icons">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-whatsapp"></i></a>
                    <a href="#"><i class="fab fa-tiktok"></i></a>
                </div>
            </div>

            <div class="footer-section">
                <h4>Customer Care</h4>
                <ul>
                    <li><a href="#">Shipping Policy</a></li>
                    <li><a href="#">Returns & Exchanges</a></li>
                    <li><a href="#">FAQs</a></li>
                </ul>
            </div>

            <div class="footer-section contact-form">
                <h4>Contact Us</h4>
                <form id="footer-contact-form">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Your Email" required>
                    <textarea placeholder="Message..." rows="3"></textarea>
                    <button type="submit" class="footer-submit">Send Message</button>
                </form>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 Amila Store | Powered by RoofX Technologies</p>
        </div>
    </footer>
    `;
}