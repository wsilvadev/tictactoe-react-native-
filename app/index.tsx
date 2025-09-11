import { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Square = ({ text, handleValue }: { text: string | any[], handleValue: (index: number) => void }) => {

  return (
    <TouchableOpacity
      style={styles.containerSquare}
      onPress={() => handleValue(0)}
    >
      <Text style={styles.textSquare}>{text}</Text>
    </TouchableOpacity>
  )
}
const emptyHistory = Array(9).fill(null);

export default function Index() {
  const [isNext, setIsNext] = useState<boolean>(true);
  const [history, setHistory] = useState<string[][]>([emptyHistory]);

  const squares = useMemo(() => history.length >= 1 ? history[history.length - 1]?.slice() : emptyHistory, [history]);

  const winner = useMemo(() => {
    const lines = [
      //horizontal lines
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      //vertical lines
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      //diagonal lines
      [0, 4, 8],
      [2, 4, 6],
    ]
    let newWinner = null;
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        newWinner = squares[a];
      }
    }

    return newWinner;
  }, [squares])

  console.log(winner)
  const handleClick = useCallback(
    (index: number): void => {
    if(winner) return;
    if (squares[index]) return;

    if (isNext) {
      squares[index] = "X";
      setHistory(h => h.concat([squares]));
      setIsNext(false);
    } else {
      squares[index] = "0";
      setHistory(h => h.concat([squares]));
      setIsNext(true);
    }
  }, [isNext, squares, winner])

  return (
    <View
      style={!winner ? styles.container : {...styles.container, backgroundColor: "lightgreen"}}
    >
      <View
        style={styles.containerGame}>
        <Square text={squares[0]} handleValue={() => handleClick(0)} />
        <Square text={squares[1]} handleValue={() => handleClick(1)} />
        <Square text={squares[2]} handleValue={() => handleClick(2)} />
        <Square text={squares[3]} handleValue={() => handleClick(3)} />
        <Square text={squares[4]} handleValue={() => handleClick(4)} />
        <Square text={squares[5]} handleValue={() => handleClick(5)} />
        <Square text={squares[6]} handleValue={() => handleClick(6)} />
        <Square text={squares[7]} handleValue={() => handleClick(7)} />
        <Square text={squares[8]} handleValue={() => handleClick(8)} />
      </View>
      <View style={styles.containerDescription}>
        <Text style={styles.textDescription} >{winner ? "Winner: " + winner : "Next Player: " + (isNext ? "X" : "0")}</Text>

        <TouchableOpacity style={styles.rollbackButton} onPress={() => {
          if(history.length === 1) return;
          if(winner) {
            setHistory(h => h[0] ? [h[0]] : [emptyHistory]);
            setIsNext(true);
            return
          }
          setHistory(h => h.slice(0, h.length - 1));
          setIsNext(!isNext)
        }

        }>
          <Text>{winner ? "New Game" : "Rollback"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff03",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: 20,
  },
  containerGame: {
    display: "flex",
    flexWrap: "wrap",

    width: 300,
    height: 300,
    backgroundColor: "lightgray",
  },
  containerDescription: {
    marginTop: 20,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: 300,
    height: 100,
    backgroundColor: "lightgray",
  },
  containerSquare: {
    display: "flex",
    width: 100,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.2,
    borderColor: "black",
    borderStyle: "solid",
    backgroundColor: "white",
  },
  textSquare: {
    fontSize: 40,
    fontWeight: 300
  },
  rollbackButton: {
    backgroundColor: "lightblue",
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  textDescription: {
    fontSize: 20,
    fontWeight: "500",
    alignSelf: "center",
    marginLeft: 10,
  }
})