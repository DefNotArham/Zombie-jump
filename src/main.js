import kaplay from "kaplay";

const k = kaplay({});

loadSound(
  "gameSound",
  "/sounds/Direction.mp3"
);

loadSound(
  "heartSound",
  "/sounds/heartcollect.mp3"
);

loadSound(
  "zombieAttack",
  "/sounds/zombieattack.mp3"
);

loadSound(
  "gameoverSound",
  "/sounds/gameover.wav"
);

loadSprite(
  "bg",
  "/assets/background.jpg"
);

let score = 0;

function spawnEnemy() {
  let speed = 500 + score * 15;

  loadSprite(
    "zombie",
    "/assets/zombean.png"
  );
  k.add([
    k.sprite("zombie"),
    k.pos(1800, 550),
    k.area(),
    k.body(),
    k.scale(-1, 1),
    k.move(k.vec2(-1, 0), speed),
    "enemy",
  ]);
}

k.scene("game", () => {
  loadBean();
  loadSprite(
    "zombie",
    "/assets/zombean.png"
  );
  loadSprite(
    "heart",
    "/assets/heart.png"
  );

  loadSound(
    "bean_voice",
    "/sounds/bean_voice.wav"
  );

  add([
    k.sprite("bg"),
    k.pos(0, 0),
    k.scale(2),
  ]);

  k.setGravity(2500);
  const bgMusic = k.play("gameSound", {
    loop: true,
  });

  const player = k.add([
    k.sprite("bean"),
    k.pos(k.center()),
    k.area(),
    k.body({
      jumpForce: 800,
    }),
    k.health(5),
    "player",
    offscreen(),
  ]);

  const platform = k.add([
    k.rect(1900, 800),
    k.pos(0, 700),
    k.area(),
    k.color(6, 189, 118),
    k.body({
      isStatic: true,
    }),
  ]);

  const hpText = k.add([
    k.text("Hp:" + player.hp()),
    k.pos(20, 20),
  ]);

  const scoreText = k.add([
    k.text("Score: 0"),
    k.pos(1000, 20),
  ]);

  k.loop(1, () => {
    score++;
    scoreText.text = "Score: " + score;
  });

  player.onKeyPress("space", () => {
    if (player.isGrounded()) {
      player.jump();
      k.play("bean_voice");
    }
  });

  k.loop(10, () => {
    let heartSpeed = 500 + score * 15;

    const heart = k.add([
      k.sprite("heart"),
      k.pos(1200, 0),
      k.area(),
      k.body(),
      k.scale(-1, 1),
      k.move(k.vec2(-1, 0), heartSpeed),
      "heart",
    ]);
  });

  k.loop(0.8 + score * 15, () => {
    spawnEnemy();
  });

  player.onCollide("enemy", (enemy) => {
    player.hurt(1);
    hpText.text = "HP: " + player.hp();
    k.play("zombieAttack");
    if (player.hp() <= 0) {
      bgMusic.stop();
      k.go("gameover");
    }
  });
  player.onCollide("heart", (h) => {
    k.play("heartSound");
    player.heal(1);
    k.destroy(h);
    hpText.text = "HP: " + player.hp();
  });

  player.onExitScreen(() => {
    score = 0;
    bgMusic.stop();
    k.go("gameover");
  });
});

k.scene("gameover", () => {
  score = 0;

  add([
    k.sprite("bg"),
    k.pos(0, 0),
    k.scale(2),
  ]);

  add([
    k.rect(1900, 600),
    k.pos(0, 700),
    k.area(),
    k.color(6, 189, 118),
    k.body({
      isStatic: true,
    }),
  ]);

  k.play("gameoverSound");
  k.add([
    k.text("GAME OVER", { size: 80 }),
    k.pos(k.center()),
    k.anchor("center"),
  ]);

  k.add([
    k.text("Press R to restart", {
      size: 32,
    }),
    k.pos(
      k.center().x,
      k.center().y + 80
    ),
    k.anchor("center"),
  ]);

  k.onKeyPress("r", () => {
    k.go("game");
  });
});

k.scene("Direction", () => {
  add([
    k.sprite("bg"),
    k.pos(0, 0),
    k.scale(2),
  ]);

  add([
    k.rect(1900, 600),
    k.pos(0, 700),
    k.area(),
    k.color(6, 189, 118),
    k.body({
      isStatic: true,
    }),
  ]);

  k.add([
    k.text("Press SPACE to start", {
      size: 48,
    }),
    k.pos(k.center()),
    k.anchor("center"),
  ]);

  k.onKeyPress("space", () => {
    k.go("game");
  });

  spawnEnemy();
});

// start the game
k.go("Direction");
