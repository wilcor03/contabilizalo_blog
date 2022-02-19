<?php

use Illuminate\Database\Seeder;
use App\Suscriber;

class SuscribersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
      foreach(Self::SUSCRIBERS as $s){
        echo "Inserting:: ".$s[0]."\n";

        if(!filter_var($s[0], FILTER_VALIDATE_EMAIL)){
          continue;
        }

        /*if(preg_match("/^\w+$/i", "Gomez")){
          dd('valido');
        }
        
        dd('find');*/


      	$exists = Suscriber::where('email', $s[0])->exists();
      	if($exists){
      		continue;
      	}
        
      	$sus = new Suscriber;
      	$sus->name = $s[1] == "" ? NULL : strtoupper($s[1]);        
      	$sus->email = $s[0];
        $sus->type = 'excel';
      	if($sus->save()){
      		echo $s[0]." Saved!\n";
      	}      	
      }
    }

    const SUSCRIBERS = [
      ['yulycadiz263@gmail.com','Yuleidys Yeniree Cadiz Salcedo'],
['stefanyysalcedo@gmail.com','Yorgelys Stefany Cadiz Salcedo'],
['hayakvc@gmail.com','Haya Kutaky Vásquez Carrión'],
['esdi1982@hotmail.com','Esperanza Diaz'],
['daylimartinez04@gmail.com','Dayli Martinez'],
['jorvalq83@gmail.com','Jorge Luis Valencia Quiroz'],
['karenysuarez97@gmail.com','Karen Yarine Suárez Suárez'],
['angelicabuitron.wiese@gmail.com','Antonia Taipe Espeza'],
['maristasperuvian@protonmail.com','Eber Ricardo Díaz Franco'],
['kokirucho@gmail.com','Jorge Rivas'],
['aurora-202@hotmail.cl','Aurora del carmen flores bustos'],
['mpr.241104@gmail.com','Mariana Gabriela Prado Roldán'],
['jennyaguirre10@hotmail.com','Jenny Aguirre Uceda'],
['candelariasalomemolina_@hotmail.com','Candelaria Salomé Molina'],
['blancahr04@hotmail.com','Blanca Hernandez Romero'],
['doramenjura@gmail.com','Dora Nelsy Menjura Páez'],
['alvarezgg21@gmail.com','Gabriela Alejandra Alvarez'],
['ventas1.offsetcori@gmail.com','Ivan Eric Cortes Rosas'],
['lzapataperez@gmail.com','Luis Zapata Perez'],
['joya.coqueta@gmail.com','joyas coqueta'],
['jorsh4176@gmail.com','Jorge Rodríguez'],
['celia_salazar_p@hotmail.com','Celia Salazar Pérez'],
['pradoalbitresb@gmail.com','Brandon Stefano prado albitres'],
['lpiedrahita526@gmail.com','Lordayro Piedrahita'],
['luis.sotof@cmpc.cl','Luis Soto Fariña'],
['lilalaffeter@gmail.com','Liseth Laffeter Guadamuz'],
['recoline@gmail.com','CUAUHTEMOC ESTRADA'],
['alexandra.salgado@hotmail.com','Alexandra Salgado Tovar'],
['damarisgallegos0807@gmail.com','DAMARIS SALOME GALLEGOS CHASIPANTA'],
['kokirucho@gmail.com','Jorge Rivas'],
['tito_vargas@hotmail.com','MARINO TITO ARAUJO VARGAS'],
['martin1117260@gmail.com','Martín Antonio Jiménez Libérata'],
['ivonnerosa04@gmail.com','Flor Rosales'],
['elygiraldo83@gmail.com','Elizabeth Giraldo Sánchez'],
['pamoralesl@unac.edu.co','Paula Andrea Morales León'],
['c.lorenagananb@gmail.com','Claudia Lorena Gañán Bueno'],
['juan-sebastian3@hotmail.com','Juan Sebastián Almeida Suárez'],
['sipb0526@gmail.com','Sandra Pena'],
['deeogomez@gmail.com','AUDREY OLAYA'],
['viviana.hernandez2012@gmail.com','viviana del mar hernandez'],
['joseparavavi007@gmail.com','Jose Alejandro Paravavi'],
['ebarrada@unac.edu.co','Elizabeth Barrada Soto'],
['mjosmar57@gmail.com','Josmar Martínez Valencia'],
['maurine.zendoia@gmail.com','Mauriñe Zendoia Iguaran'],
['anyiljc7@gmail.com','Anyi Jimenez'],
['frefriquijada5@gmail.com','Freliannys quijada'],
['vanecevallos14@gmail.com','KIMBERLY VANESSA CEVALLOS GARZON'],
['dobleaafx@gmail.com','absalon adames'],
['karolina.moralez1@gmail.com','Esteban Gallardo Reynada'],
['litzy.1542@gmail.com','Eduvigez Lizet Mateo Cruz'],
['westermayeralicia@gmail.com','Alicia Elizabeth Westermayer Romero'],
['reyna.150a@gmail.com','Reyna Anderson'],
['kiara_hn200@hotmail.com','Nancy Herrera'],
['bastosal2003@icloud.com','Alvaro Bastos'],
['jchavezcruz474@gmail.com','Jesús Martín Chávez Cruz'],
['jahana111@gmail.com','Johana Castro Quijada'],
['karla.bastosp@gmail.com','Karla Bastos'],
['simonjosecandelas@gmail.com','Simon Candelas'],
['prof.freddieayusorosa@yahoo.com','Freddie Ayuso-Rosa'],
['jaimepara@gmail.com','Jaime parada contreras'],
['medinadanielsan@gmail.com','Daniel Medina'],
['lhcortes80@hotmail.com','Luis Hernando Cortes Perez'],
['mylu.r.d.mm@gmail.com','Myrian Medina'],
['ccastorena.patricia@gmail.com','Patricia Castorena Gutiérrez'],
['jmendezcerquera@yahoo.es','Jorge Enrique n'],
['suadykalbakgi@hotmail.com','Suady Kalbakgi'],
['aletrujillo_1984@hotmail.com','Alejandra Trujillo Bravo'],
['estefaniaolavarria@gmail.com','Estefania Silvana olavarria toledo'],
['ulloa24jessi@gmail.com','Jessica andrea Ulloa guerrero'],
['educadatos.web@gmail.com','Catalina Garcia'],
['mejiachunvictor@gmail.com','Victor Manuel Mejia chun'],
['ititina_27@hotmail.com','ISABEL CRISTINA RODRIGUEZ CARDENAS'],
['icghder@gmail.com','Ingrid García de Rodríguez'],
['alejandra.afresilva@gmail.com','Carmen Alejandra Afre Silva'],
['carlosmarioceballosclavijo@gmail.com','Carlos Mario Ceballos Clavijo'],
['galvan_1298@hotmail.com','Rodrigo Uriel Galvan Jacinto'],
['crdianaj@gmail.com','Diana Julieth Cifuentes Rodríguez'],
['leilaacua12@gmail.com','Leila Adriana Acuña'],
['guiselcarba16-10@hotmail.com','guisell lorena carvajal gutierrez'],
['edwzamor91@hotmail.com','Edwin Zamorano'],
['jucefes02@gmail.com','Julio cesar fernandez espir'],
['paulbeltranm@hotmail.com','Paul Estuardo Beltran Miñan'],
['violeta640308@yahoo.com.mx','Luz Violeta Ares Ocaña'],
['saruizb2021@gmail.com','Santiago Ruiz Barrero'],
['joseescuing@gmail.com','José Santiago Castaneda'],
['gabyzary1@hotmail.com','Liliana Cabezas'],
['evelasquezr10@gmail.com','Edwin Velasquez Rosso'],
['mariaodilav@gmail.com','Maria Odila Velandia'],
['alejanarvaez98@gmail.com','Alejandra Narvaez'],
['camila.florez0730@gmail.com','María Camila Flórez Quintero'],
['rosal201290@gmail.com','Rosalba Garcia Cruz'],
['danilo@ccompany.com.co','Danilo Ferrigno'],
['santica0816@hotmail.com','Yaneth Santamaria Velez'],
['ycarolinazuleta@gmail.com','Yenifer Carolina Zuleta Londoño'],
['mpaisita18@hotmail.com','María Stefanía Grisales Mejía'],
['flp.lopez33@gmail.com','Felipe Lopez'],
['kpetit407@gmail.com','Keyla petit'],
['raidarh@hotmail.com','Ruth Aida Rosales Hernandez'],
['lem_adri@hotmail.com','Ana Paola Lema'],
['sergiomorenocontador@gmail.com','Sergio moreno'],
['contacto@estado33.cl','ERNESTO ALARCON JARAMILLO'],
['marielitadomingaray@gmail.com','Marielita Dominga Raymundo Lopez'],
['jhongmolina@yahoo.es','Jhon Gabriel Molina Acosta'],
['jairibarguem@gmail.com','Jairo lbarguen'],
['naimeagv@gmail.com','Nayme Andres Garcia Vergara'],
['kelmarru@hotmail.com','kelly jhoana marrugo villadiego'],
['juan.rodriguez.maldonado@gmodelo.com.mx','Juan Valentín Rodriguez Maldonado'],
['mapibar40@hotmail.com','María del pilar Barreto'],
['gulivasquez@gmail.com','Guliana Moceda Vasquez Velarde de Asenjo'],
  ];
}