function findPalindorm(s) {
  const words = s.split(" ");
  const palindroms = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const reversedWord = word.split('').reverse().join('');
    if (word === reversedWord) {
      palindroms.push(word);
    };
  };

  return palindroms;
};


console.log(findPalindorm('non salom level racecar'));

console.log(findPalindorm('dad mom hello world civic'));

console.log(findPalindorm('anna kayak test radar'));
