import Item from './Item'
function Lista (){

    return(
        <>
           <h2> Filme - Ano De Lançamento - Gênero - Nome Personagem</h2>
           <ul>
            <Item nome_filme="Uma Ideia De Você" ano_lancamento={2003} genero="Romance, Comédia" nome_personagem="Solène Marchand."/>
            <Item nome_filme="O Diabo Veste Prada" ano_lancamento={2006} genero="Comédia, Drama" nome_personagem="Andrea (Andy) Sachs."/>
            <Item nome_filme="O Diário Da Princesa" ano_lancamento={2001} genero="Comédia, Romance, Família" nome_personagem="Mia Thermopolis."/>
            <Item nome_filme="Noivas Em Guerra" ano_lancamento={2009} genero="Comédia, Romance" nome_personagem="Emma Allen."/>
            <Item nome_filme="Uma Garota Encantada" ano_lancamento={2004} genero="Romance, Fantasia, Comédia" nome_personagem="Ella de Frell."/>
            <Item nome_filme="Interestelar" ano_lancamento={2014} genero="Ficção Científica, Drama" nome_personagem="Amelia Brand."/>
            <Item nome_filme="Os Miseráveis" ano_lancamento={2012} genero="Drama, Musical" nome_personagem="Fantine."/>
            <Item nome_filme="Amor e Outras Drogas" ano_lancamento={2010} genero="Romance, Comédia" nome_personagem="Maggie Murdock."/>
            <Item nome_filme="Oito Mulheres e um Segredo" ano_lancamento={2018} genero="Comédia, Crime" nome_personagem="Daphne Kluger."/>
            <Item nome_filme="Alice no País das Maravilhas" ano_lancamento={2010} genero="Fantasia, Aventura" nome_personagem="Rainha Branca (White Queen)."/>
            <Item nome_filme="A Última Coisa que Ele Queria" ano_lancamento={2020} genero="Drama, Suspense" nome_personagem="Elena McMahon."/>
           </ul>
        </>
    )
}
export default Lista;