import logo from './logo.svg';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <>
  <div className="container-fluid bg-color">
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src="assets/images/Logo.png" alt="" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav px-4">
            <a className="nav-link active" aria-current="page" href="#">
              Today Special Offers
            </a>
            <a className="nav-link" href="#">
              Why Foodhut
            </a>
            <a className="nav-link" href="#">
              our Menu
            </a>
            <a className="nav-link" href="#">
              Our Popular Food
            </a>
            <button className="btn btn-danger rounded-pill ">
              Download App
            </button>
          </div>
        </div>
      </div>
    </nav>
    <div className="row">
      <div className="d-flex flex-column flex-md-row justify-content-center align-items-center">
        {/* Text Column */}
        <div className="col-md-6 col-12 ps-5 mb-4 mb-md-0">
          <div className="main-tag">
            <i className="bi bi-heart-fill" /> People Trust us
          </div>
          <div className="heading-1">
            We're <span className="serious">Serious</span> For
            <div>
              <span className="serious">Food</span> &amp;{" "}
              <span className="delivery">Delivery</span>.
            </div>
          </div>
          <div className="main-h-2">
            Best cooks and best delivery guys all at your
            <div>service. Hot tasty food will reach you in 60</div> minutes.
          </div>
          <div className="search-bar mt-3">
            <i className="bi bi-search" />
            <input type="text" placeholder="Search food" />
            <button className="search-btn">
              <i className="bi bi-search" />
            </button>
          </div>
          <div className="d-flex flex-column flex-sm-row align-items-center py-4 gap-3 gap-sm-5">
            <div>
              <button className="btn rounded-pill btn-danger">
                Download App
              </button>
            </div>
            <span>
              <button className="play-btn">
                <i className="bi bi-play-fill" />
              </button>{" "}
              Watch Video
            </span>
          </div>
        </div>
        {/* Image Column */}
        <div className="col-md-6 col-12 text-center">
          <img src="assets/images/main image.png" alt="" className="img-fluid" />
        </div>
      </div>
    </div>
    <div className="d-flex ps-5 ">
      <img src="assets/images/slider.png" alt="" />
    </div>
  </div>
  <div className="row">
    <div className="d-flex flex-column justify-content-center align-items-center py-5">
      <div className="special-h1">
        Today <span className="serious">special</span> offers
      </div>
      <div className="special-h2">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the
        <div className="d-flex flex-column justify-content-center align-items-center">
          industry's standard dummy text ever since the 1500s
        </div>
      </div>
    </div>
  </div>
  <div className="card-bar">
    <div className="card card-1st">
      <img
        src="assets/images/first-product-section/1st.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Kebab</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/first-product-section/2nd.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Tikka</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/first-product-section/3rd.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Desi Chowmein</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/first-product-section/4th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Chargha</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="row">
    <div className="d-flex justify-content-center align-items-center">
      <div className="col-6">
        <img
          src="assets/images/2nd main section/main-img.png"
          alt=""
          className="img-fluid"
        />
      </div>
      <div className="col-6">
        <div className="h-2nd-sec">
          We are <span className="serious">more</span> than{" "}
          <div>
            <span className="delivery">multiple</span> service
          </div>
        </div>
        <div className="special-h2">
          This is a type of resturent which typically serves food and drink, in
          addition to light
          <div>
            refreshments such as baked goods or snacks. The term comes frome the
            rench
          </div>{" "}
          word meaning food
        </div>
        <div className="small-icons-container d-flex justify-content-center gap-5">
          {/* First Column */}
          <div className="small-icons d-flex flex-column gap-3">
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/1st small.png" alt="" />
              </div>
              <div>Online Order</div>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/2nd small.png" alt="" />
              </div>
              <div>24/7 Service</div>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/1st small.png" alt="" />
              </div>
              <div>Pre-Reservation</div>
            </div>
          </div>
          {/* Second Column */}
          <div className="small-icons d-flex flex-column gap-3">
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/2nd small.png" alt="" />
              </div>
              <div>Oragonized Foodhut Place</div>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/1st small.png" alt="" />
              </div>
              <div>Super Chef</div>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div>
                <img src="assets/images/2nd main section/2nd small.png" alt="" />
              </div>
              <div>Clean Kitchen</div>
            </div>
          </div>
        </div>
        <button className="btn btn-info rounded-pill sec-2-btn">
          About Us
        </button>
      </div>
    </div>
  </div>
  <div className="row">
    <div className="end-heading">
      <span className="serious">Menu</span> That{" "}
      <span className="delivery">Always</span> Make You{" "}
      <div>
        Fall In <span className="serious">Love</span>
      </div>
    </div>
  </div>
  <div className="menu-bar">
    <div className="menu-div">Roman</div>
    <div className="menu-div">Breakfast</div>
    <div className="menu-div">Lunch</div>
    <div className="menu-div">Dinner</div>
    <div className="menu-div">Maxican</div>
    <div className="menu-div">Italian</div>
    <div className="menu-div">Desserts</div>
    <div className="menu-div">Drinks</div>
  </div>
  <div className="card-bar">
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/1st.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Kebab</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/2nd.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Tikka</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/3rd.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Desi Chowmein</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/4th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Chargha</h3>
        <p className="card-text card-h2">Lorem Ipsum is simply dummy</p>
        <div>text of the printing and</div>typesetting industry
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="card-bar">
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/5th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Kebab</h3>
        <p className="card-text card-h2">Get in touch with us anytime</p>
        <div>with smoky flavor</div>A perfect blend of spices
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/6th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Tikka</h3>
        <p className="card-text card-h2">Juicy chicken tikka infused rich</p>
        <div>Grilled to perfection for</div>a bold and irresistible flavor.
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/7th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Desi Chowmein</h3>
        <p className="card-text card-h2">Desi-style chowmein with</p>
        <div>bold spices and fresh veggies</div>A perfect fusion of street-style.
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
    <div className="card card-1st">
      <img
        src="assets/images/3rd product section/8th.png"
        alt=""
        className="card-img-top"
      />
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <div className="image-group">
            <img src="assets/images/rating/1st-new.png" alt="" />
            <img src="assets/images/rating/2nd.png" alt="" />
            <img src="assets/images/rating/3rd.png" alt="" />
          </div>
          <div>
            <i className="bi bi-star-fill" /> (4.5)
          </div>
        </div>
        <h3 className="card-title">Chicken Chargha</h3>
        <p className="card-text card-h2">Crispy, tender desi charga in</p>
        <div>A full-flavored feast that</div>brings true desi taste.
        <p />
        <div>
          <button className="btn btn-info rounded-pill order-now-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="d-flex justify-content-center align-items-center end-section">
    <div className="col-6">
      <div className="end-h1">
        It’s Now <span className="serious">More Easy</span> to{" "}
        <span className="delivery">Order</span>
        <div>
          by Our Mobile <span className="serious">App</span>
        </div>
      </div>
      <div className="end-h2">
        All you need to do is downlode one of the best delivery apps, make{" "}
        <div>
          {" "}
          a and most companies are opting for mobile app devlopment for{" "}
        </div>
        food delivery
      </div>
      <div className="store-badges">
        <img
          src="images/end images/google play image.png"
          alt="Google Play"
          className="badge"
        />
        <img
          src="images/end images/app store image.png"
          alt="App Store"
          className="badge"
        />
      </div>
    </div>
    <div className="col-6">
      <img
        src="assets/images/end images/Group 8479.png"
        alt=""
        className="ing-fluid"
      />
    </div>
  </div>
  <div className="container">
    <div className="row">
      <div className="col-12 d-flex flex-column flex-md-row justify-content-center align-items-center pt-5 gap-4 gap-md-5">
        <div className="col-12 col-md-5 text-center text-md-start mb-4 mb-md-0">
          <div className="foodhut">Foodhut</div>
          <div>
            Where great taste meets fast, 
            <div>reliable service, Your favorite food, </div> delivered fresh every time.
          </div>
          <div className="end-icons mt-3 d-flex justify-content-center justify-content-md-start gap-3">
            <i className="bi bi-facebook" />
            <i className="bi bi-instagram" />
            <i className="bi bi-twitter" />
          </div>
        </div>
        <div className="col-12 col-md-7 d-flex flex-column flex-md-row align-items-center align-items-md-start justify-content-center gap-4 gap-md-5">
          <div className="d-flex flex-column flex-sm-row justify-content-center align-items-start gap-4 mb-4 mb-md-0">
            <div className="d-flex flex-column justify-content-center align-items-center">
              <div className="about-us">About Us</div>
              <ul className="ul-style text-center">
                <li>About Us</li>
                <li>Service Us</li>
                <li>Contact</li>
                <li>Company</li>
              </ul>
            </div>
            <div className="d-flex flex-column justify-content-center align-items-center">
              <div className="about-us">About Us</div>
              <ul className="ul-style text-center">
                <li>About Us</li>
                <li>Service Us</li>
                <li>Contact</li>
                <li>Company</li>
              </ul>
            </div>
          </div>
          <div className="d-flex flex-column pb-2 align-items-center flex-grow-1">
            <div className="foodhut text-center">Get in touch</div>
            <div className="text-center">
              We’re here to help you with quick and reliable support.
              <div>Get in touch with us anytime.</div>
            </div>
            <div className="d-flex flex-column flex-sm-row gap-3 gap-sm-4 pt-4 justify-content-center w-100">
              <input
                className="end-input flex-grow-1"
                type="email"
                placeholder="Email"
              />
              <button className="btn rounded-pill end-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</>

  );
}

export default App;
