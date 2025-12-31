let storyHistory = "";
let clues = [];

const startStory = `
눈을 뜨자 낡은 교실 천장이 보였다.
형광등은 깜빡이고 있고, 교실 안에는 인기척이 없다.

칠판에는 지워지지 않은 문장이 남아 있다.
“이곳을 탈출하라.”

교실 문은 잠겨 있고 창문 밖은 어둡다.
`;

const startChoices = [
  "교실 문을 조사한다",
  "칠판의 문장을 자세히 살펴본다",
  "책상과 사물함을 뒤진다"
];

function addClue(clue) {
  if (!clues.includes(clue)) clues.push(clue);
  renderClues();
}

function renderClues() {
  const clueList = document.getElementById("clue-list");
  clueList.innerHTML = "";
  clues.forEach(clue => {
    const li = document.createElement("li");
    li.innerText = clue;
    clueList.appendChild(li);
  });
}

function canEscape() {
  // 탈출하려면 칠판의 숫자와 교실 열쇠가 필요
  return clues.includes("교실 열쇠") && clues.includes("칠판의 숫자");
}

function successEnding() {
  renderStory(
    `문에 열쇠를 꽂자 오래된 잠금장치가 풀렸다.
문이 열리고, 차가운 공기가 얼굴을 스친다.

너는 마침내 학교를 탈출했다.
이곳에 남겨진 단서들은 누군가의 실험이었음을 암시하고 있었다.

【탈출 성공】`,
    []
  );
}

function failEnding() {
  renderStory(
    `문을 열려고 했지만, 아무 일도 일어나지 않는다.
아직 중요한 단서를 놓친 것 같다.

이 학교는 쉽게 너를 놓아주지 않을 것 같다.`,
    ["다시 조사한다"]
  );
}

function tryEscape() {
  if (canEscape()) successEnding();
  else failEnding();
}

function handleChoice(choice) {
  storyHistory += "\n" + choice;

  // 단서 추가
  if (choice === "사물함을 조사한다") addClue("교실 열쇠");
  if (choice === "칠판의 문장을 자세히 살펴본다") addClue("칠판의 숫자");

  let nextText = "";
  let nextChoices = [];

  // 선택지 분기
  switch (choice) {
    case "교실 문을 조사한다":
      // 교실 문을 조사했을 때 칠판의 숫자와 교실 열쇠가 모두 있어야 문을 열 수 있음
      if (canEscape()) {
        nextText = "교실 문이 열렸다. 이제 탈출할 수 있다.";
        nextChoices = [];
      } else {
        nextText = "교실 문은 잠겨있다. 단서를 더 찾아보자.";
        nextChoices = ["다른 장소를 조사한다"];
      }
      break;

    case "칠판의 문장을 자세히 살펴본다":
      if (!clues.includes("칠판의 숫자")) {
        addClue("칠판의 숫자");
        nextText = "칠판에서 '37-12=?'라는 숫자를 찾았다.";
      } else {
        nextText = "이미 칠판에서 숫자를 찾았다.";
      }
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    case "책상과 사물함을 뒤진다":
      nextText = "낡은 사물함에서 교실 열쇠를 발견했다!";
      addClue("교실 열쇠");
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    case "다른 장소를 조사한다":
      nextText = "복도, 화장실, 교무실 중 어디로 갈까?";
      nextChoices = ["복도로 간다", "화장실을 조사한다", "교무실을 조사한다", "교실로 돌아간다"];
      break;

    case "복도로 간다":
      nextText = "복도에는 버려진 가방과 오래된 신문이 있다.";
      nextChoices = ["교무실을 조사한다", "교실로 돌아간다"];
      break;

    case "화장실을 조사한다":
      nextText = "화장실은 어두컴컴하고 아무것도 없다.";
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    case "교무실을 조사한다":
      nextText = "교무실에서 중요한 단서를 찾았다! 녹슨 열쇠를 발견했다!";
      addClue("녹슨 열쇠");
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    case "발견한 단서를 정리한다":
      nextText = "단서를 정리하던 중, 중요한 단서가 떠오른다.";
      nextChoices = ["다른 장소를 조사한다", "출구로 간다"];
      break;

    case "출구로 간다":
      tryEscape();
      return;

    case "다시 조사한다":
      nextText = "다시 학교를 조사하기로 했다.";
      nextChoices = ["다른 장소를 조사한다", "출구로 간다"];
      break;

    case "교실로 돌아간다":
      nextText = "교실로 돌아왔다. 다시 단서를 확인할 수 있다.";
      nextChoices = ["교실 문을 조사한다", "사물함을 다시 조사한다", "칠판을 다시 조사한다"];
      break;

    // 추가된 부분: "칠판을 다시 조사한다"에서 단서를 획득했는지 체크
    case "칠판을 다시 조사한다":
      if (clues.includes("칠판의 숫자")) {
        nextText = "이미 칠판에서 숫자를 찾았다.";
      } else {
        addClue("칠판의 숫자");
        nextText = "칠판에서 '37-12=?'라는 숫자를 찾았다.";
      }
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    // 사물함을 다시 조사할 때, 단서를 얻지 못한다고 표시
    case "사물함을 다시 조사한다":
      nextText = "사물함에는 아무것도 없다.";
      nextChoices = ["다른 장소를 조사한다", "교실로 돌아간다"];
      break;

    default:
      nextText = `너는 "${choice}"를 선택했다.`;
      nextChoices = ["다른 장소를 조사한다", "출구로 간다"];
      break;
  }

  renderStory(nextText, nextChoices);
}

function renderStory(text, choices) {
  document.getElementById("story").innerText = text;

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.innerText = choice;
    btn.onclick = () => handleChoice(choice);
    choicesDiv.appendChild(btn);
  });
}

// 게임 시작
renderStory(startStory, startChoices);
