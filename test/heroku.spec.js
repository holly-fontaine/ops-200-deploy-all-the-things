/* global define, it, describe, beforeEach, document */
const chai = require("chai");
const chaiMatch = require("chai-match");
const chaiHttp = require("chai-http");
const config = require("../config.json");

const expect = chai.expect;
chai.use(chaiMatch);
chai.use(chaiHttp);

const projects = [
  "astro-weight-calculator",
  "change-calculator",
  "san-diego-top-spots",
  "mortgage-calculator",
  "react-change-calculator",
  "react-top-spots",
  "react-vstda",
  "hackathon",
  "express-server",
  "movie-finder",
  "log-all-the-things",
  "node-vstda",
];

const checkValidHerokuUrl = (url) => {
  expect(url).to.match(
    /^https?:\/\/.+/,
    `Expected ${config.heroku_url} to match http://*.herokuapp.com`,
  );
};

describe("Heroku Workshop", function () {
  this.timeout(6500);
  describe("config file", function () {
    projects.forEach((project) => {
      it(`includes a key called "${project}" with a valid Heroku URL for a value`, () => {
        expect(config[project]).to.exist;
        checkValidHerokuUrl(config[project]);
      });
    });
  });

  describe("heroku apps", function () {
    projects.forEach((project) => {
      this.timeout(15000);
      it(`${project} is deployed`, (done) => {
        chai
          .request(config[project])
          .get("/")
          .end((err, res) => {
            expect(err).to.be.null;
            expect(res).to.have.status(200);
            done();
          });
      });
    });
  });
});
