import Card  from "../../components/Card/Card";

function About () {
    return (
        <div style={{display:"flex", gap:"20px",justifyContent:"space-between" }}>
            <Card
            название="Айфон 14 про макс"
            Описание="Айфон 14 про макс - это флагманский смартфон от Apple."/>
            <Card
            название="Айфон 14 про"
            Описание="Айфон 14 про - это современный смартфон от Apple."/>
            <Card
            название="Айфон 14"
            Описание="Айфон 14 - это современный смартфон от Apple."/>
        </div>
    )
}

export default About;