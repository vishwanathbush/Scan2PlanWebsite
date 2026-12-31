// The player on the Podcast page: arrows step through the episodes.
(function () {
  var EPISODES = [
    {
      "n": "33",
      "t": "Ep. 33, Pamela Smith · Twine Architectural Studio",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/33-Practice-Forward-Podcast-Pamela-Smith-e3e6etq"
    },
    {
      "n": "32",
      "t": "Ep. 32, Jeannie Bertolaccini · Ordiz-Melby Architects",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/32-Practice-Forward-Podcast-Jeannie-Bertolaccini-e3e6er1"
    },
    {
      "n": "31",
      "t": "Ep. 31, Bo Sundius · Bunch Design",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/31-Practice-Forward-Podcast-Bo-Sundius-e39vp6q"
    },
    {
      "n": "30",
      "t": "Ep. 30, Hormuz Batliboi · Batliboi Studio",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/30-Practice-Forward-Podcast-Hormuz-Batliboi-e39fpso"
    },
    {
      "n": "29",
      "t": "Ep. 29, Julien Jalbert · Knickerbocker Group",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/29-Practice-Forward-Podcast-Julien-Jalbert-e39fpm7"
    },
    {
      "n": "28",
      "t": "Ep. 28, Cole Mears · Sweet Sparkman Architects",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/28-Practice-Forward-Podcast-Cole-Mears-e39fk1a"
    },
    {
      "n": "27",
      "t": "Ep. 27, Jeremiah Russell · Rogue Architecture",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/27-Practice-Forward-Podcast-Jeremiah-Russell-e37ji88"
    },
    {
      "n": "26",
      "t": "Ep. 26, Jamaal Siddiqui · Yusra Design + Build",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/26-Practice-Forward-Podcast-Jamaal-Siddiqui-e37ji5u"
    },
    {
      "n": "25",
      "t": "Ep. 25, Dmitrii Shishov · OCV Architects",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/25-Practice-Forward-Podcast-Dmitrii-Shishov-e37ji1d"
    },
    {
      "n": "24",
      "t": "Ep. 24, Eric Rains · Eric Rains Landscape Architecture",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/24-Practice-Forward-Podcast-Eric-Rains-e37jhtu"
    },
    {
      "n": "23",
      "t": "Ep. 23, Omar Clennon · Clennon Design Studio",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/23-Practice-Forward-Podcast-Omar-Clennon-e369lir"
    },
    {
      "n": "22",
      "t": "Ep. 22, David Bois · Arrowstreet",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/22-Practice-Forward-Podcast-David-Bois-e369lg0"
    },
    {
      "n": "21",
      "t": "Ep. 21, Mark Foster Gage · Mark Foster Gage Architects",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/21-Practice-Forward-Podcast-Mark-Foster-Gage-e363811"
    },
    {
      "n": "20",
      "t": "Ep. 20, Winka Dubbeldam · Archi-Tectonics",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/20-Practice-Forward-Podcast-Winka-Dubbeldam-e3637vt"
    },
    {
      "n": "19",
      "t": "Ep. 19, Desiree Washington · Designs By Des Interiors",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/19-Practice-Forward-Podcast-Desiree-Edge-e3637s7"
    },
    {
      "n": "18",
      "t": "Ep. 18, Ric Stott · Stott Architecture",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/18-Practice-Forward-Podcast-Ric-Stott-e35cp93"
    },
    {
      "n": "17",
      "t": "Ep. 17, Madelaine Mayer · ADROIT",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/17-Practice-Forward-Podcast-Madelaine-Mayer-e35cp1q"
    },
    {
      "n": "16",
      "t": "Ep. 16, Shawn Hamlin · Hamlin Design Group",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/16-Practice-Forward-Podcast-Shawn-Hamlin-e35coo2"
    },
    {
      "n": "15",
      "t": "Ep. 15, Adam Dayem · actual / office",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/15-Practice-Forward-Podcast-Adam-Dayem-e34klm9"
    },
    {
      "n": "14",
      "t": "Ep. 14, Rahul Shah · Tight House",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/14-Practice-Forward-Podcast-Rahul-Shah-e34ir7a"
    },
    {
      "n": "13",
      "t": "Ep. 13, Margaret Schedel, Nick Hwang, Chase Pierson · Lyrai",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/13-Practice-Forward-Podcast-Margaret-Schedel--Nick-Wang--and-Chase-Pierson-e34imaj"
    },
    {
      "n": "12",
      "t": "Ep. 12, Jeff Akerman · RISE Architecture",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/12-Practice-Forward-Podcast-Jeff-Akerman-e348d3f"
    },
    {
      "n": "11",
      "t": "Ep. 11, Adam McCullough · Arch&Type",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/11-Practice-Forward-Podcast-Adam-McCullough-e348brn"
    },
    {
      "n": "10",
      "t": "Ep. 10, Eugene Colberg · Colberg Architecture",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/10-Practice-Forward-Podcast-Eugene-Colberg-e348aat"
    },
    {
      "n": "9",
      "t": "Ep. 9, Michael Yarinsky · Office of Tangible Space",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/9-Practice-Forward-Podcast-Michael-Yarinsky-e34416d"
    },
    {
      "n": "8",
      "t": "Ep. 8, Pamela Glazer · Pamela Glazer Architect",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/8-Practice-Forward-Podcast-Pamela-Glazer-e342ned"
    },
    {
      "n": "7",
      "t": "Ep. 7, Spencer Luckey · Luckey Climbers",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/7-Practice-Forward-Podcast-Spencer-Luckey-e34105b"
    },
    {
      "n": "6",
      "t": "Ep. 6, Scott Bishop · Bishop Land Design",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/6-Practice-Forward-Podcast-Scott-Bishop-e33vo36"
    },
    {
      "n": "5",
      "t": "Ep. 5, Kayla Cooper · Kayla Cooper Design",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/5-Practice-Forward-Podcast-Kayla-Cooper-e33vo07"
    },
    {
      "n": "4",
      "t": "Ep. 4, Jesse Louis-Rosenberg · Nervous System",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/4-Practice-Forward-Podcast-Jesse-Louis-Rosenberg-e33vns2"
    },
    {
      "n": "3",
      "t": "Ep. 3, Bill Murphy Jr. · SPACE Architectural Studio",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/3-Practice-Forward-Podcast-William-Murphy-e33vnbb"
    },
    {
      "n": "2",
      "t": "Ep. 2, John Fry · Nexus Creative Design",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/2-Practice-Forward-Podcast-John-Fry-e33vlra"
    },
    {
      "n": "1",
      "t": "Ep. 1, Heather McManus · The Designers Collaborative",
      "u": "https://creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/1-Practice-Forward-Podcast-Heather-McManus-e33vkq7"
    }
  ];
  var at = 0;
  var frame = document.getElementById('pc-f');
  var title = document.getElementById('pc-t');
  var number = document.getElementById('pc-n');
  function go(step) {
    at = (at + step + EPISODES.length) % EPISODES.length;
    frame.src = EPISODES[at].u;
    title.textContent = EPISODES[at].t;
    number.textContent = 'EP ' + EPISODES[at].n;
  }
  document.querySelectorAll('.pc-b').forEach(function (b) {
    b.addEventListener('click', function () { go(+b.dataset.d); });
  });
})();
