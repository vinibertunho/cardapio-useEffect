import { useState, useEffect } from "react";
import styles from "./Cardapio.module.css";

function Cardapio() {
  const [pratos, setPratos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast")
      .then((response) => response.json())
      .then((dados) => {
        setPratos(dados.meals || []);
        setCarregando(false);
      })
      .catch(() => {
        setErro("Erro ao carregar os dados. Tente novamente mais tarde.");
        setCarregando(false);
      });
  }, []);

  // Função para gerar badge aleatório
  const getBadge = (index) => {
    const badges = ["Novo", "Mais Vendido", null];
    return badges[index % 3];
  };

  return (
    <div className={styles.container}>
      <h1>Pratos com Peito de Frango</h1>

      {carregando ? (
        <div className={styles.loading}>Carregando pratos...</div>
      ) : erro ? (
        <div className={styles.loading}>{erro}</div>
      ) : pratos.length === 0 ? (
        <div className={styles.loading}>Nenhum prato encontrado</div>
      ) : (
        <div className={styles.grid}>
          {pratos.map((item, index) => (
            <div key={item.idMeal} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={item.strMealThumb} alt={item.strMeal} />
                {getBadge(index) && (
                  <span className={styles.badge}>{getBadge(index)}</span>
                )}
              </div>
              <h3>{item.strMeal}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cardapio;
