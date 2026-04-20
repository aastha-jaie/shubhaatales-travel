const Introduction = () => {
  return (
    <section className="about-us-intro">
      <div className="about-us-intro-left">
        <img
          src="images/about-us.JPG"
          alt="introduction-image"
          className="introduction-image"
        />
      </div>
      <div className="about-us-intro-right">
        <h3>Hi, We are Aastha & Shubham</h3>
        <p>
          We went to the same college—yes, a typical college love story, but
          with a small twist. We didn’t actually meet on campus. Instead, we met
          at Nizamuddin Railway Station while traveling to a hackathon in
          Nagpur. That’s where our story began. We started talking, getting to
          know each other, and eventually began dating.
        </p>
        <p>
          Along with college, we also shared a love for travel and local food.
          So, after getting married, we started exploring new places together.
          That journey made us realize we wanted to create our own channel and
          share our experiences with others.{" "}
        </p>
        <p>
          We’re originally from Delhi, but we spent three years in Bangalore,
          exploring almost all of South India and a good part of North India as
          well.
        </p>
        <p>
          Currently, we live in the <strong>USA</strong>, discovering new places
          while navigating life here.
        </p>
        <p>
          In the near future, you’ll see a lot of content from us around life
          and travel in the USA.
        </p>
        <div className="btns">
          <a href="#" role="button" className="button">
            Follow us on Youtube
          </a>
          <a href="#" role="button" className="button">
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};
export default Introduction;
