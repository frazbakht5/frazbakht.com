import Isotope from "isotope-layout";
import { useEffect, useRef, useState } from "react";
import { dataImage, portfolioHover } from "../utilits";
import DetailsPopup from "./popup/DetailsPopup";

const projects = [
  {
    title: "Sample Project 1",
    shortDescription: "Sample project created by Fraz Bakht",
    img: "img/portfolio/p1.jpg",
  },
];

const Portfolio = () => {
  useEffect(() => {
    dataImage();
    portfolioHover();
  }, []);

  // Isotope
  const isotope = useRef();
  const [filterKey, setFilterKey] = useState("*");

  useEffect(() => {
    setTimeout(() => {
      isotope.current = new Isotope(".gallery_zoom", {
        itemSelector: ".grid-item",
        //    layoutMode: "fitRows",
        percentPosition: true,
        masonry: {
          columnWidth: ".grid-item",
        },
        animationOptions: {
          duration: 750,
          easing: "linear",
          queue: false,
        },
      });
    }, 500);
    return () => isotope.current.destroy();
  }, []);

  useEffect(() => {
    if (isotope.current) {
      filterKey === "*"
        ? isotope.current.arrange({ filter: `*` })
        : isotope.current.arrange({ filter: `.${filterKey}` });
    }
  }, [filterKey]);

  const handleFilterKeyChange = (key) => () => {
    setFilterKey(key);
  };

  const handleProjectClick = (project) => {
    console.log("Project clicked!\nProject ===> ", project);
    setCurrentProject(project);
    setPopup(true);
  };

  const activeBtn = (value) => (value === filterKey ? "current" : "");

  // Popup
  const [popup, setPopup] = useState(false);

  const [data, setData] = useState(projects);
  const [currentProject, setCurrentProject] = useState();

  return (
    <div className="dizme_tm_section" id="portfolio">
      {popup ? (
        <DetailsPopup
          currentProject={currentProject}
          open={popup}
          close={() => setPopup(false)}
        />
      ) : (
        <></>
      )}
      {/* <DetailsPopup  close={() => setPopup(false)} /> */}
      <div className="dizme_tm_portfolio">
        <div className="container">
          <div className="dizme_tm_main_title" data-align="center">
            <span>Portfolio</span>
            <h3>My Sample Projects</h3>
          </div>

          <div className="dizme_tm_portfolio_titles" />
          <div className="portfolio_list wow fadeInUp" data-wow-duration="1s">
            <ul className="gallery_zoom grid">
              {data.map((project, index) => {
                console.log("project.img ===> ", project.img);

                return (
                  <li
                    className="detail grid-item"
                    key={index}
                    onClick={() => handleProjectClick(project)}
                  >
                    <div className="inner">
                      <div
                        className="entry dizme_tm_portfolio_animation_wrap"
                        data-title={project.title}
                        data-category={project.shortDescription}
                      >
                        <a className="portfolio_popup" href="#portfolio">
                          <img src="img/thumbs/42-34.jpg" alt="image" />
                          <div
                            className="main"
                            style={{ backgroundImage: `url(/${project.img})` }}
                          />
                        </a>
                      </div>
                      <div className="mobile_title">
                        <h3>{project.title}</h3>
                        <span>{project.shortDescription}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="brush_1 wow zoomIn" data-wow-duration="1s">
          <img src="img/brushes/portfolio/1.png" alt="image" />
        </div>
        <div className="brush_2 wow fadeInRight" data-wow-duration="1s">
          <img src="img/brushes/portfolio/2.png" alt="image" />
        </div>
      </div>
    </div>
  );
};
export default Portfolio;
