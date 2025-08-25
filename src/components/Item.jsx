import PropTypes from "prop-types";

function Item ({nome_filme, ano_lancamento, genero, nome_personagem}) {

    return(
        <>
        <li>{nome_filme} - {ano_lancamento} - {genero} - {nome_personagem}</li>
        </>
    )
}

Item.propTypes = {
    nome_filme: PropTypes.string.isRequired,
}

export default Item;

