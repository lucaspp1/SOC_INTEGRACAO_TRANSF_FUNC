const express = require('express');
const axios = require('axios');
const xml2js = require('xml2js');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors()); // Permite requisições do front-end

// Endpoint para lidar com a transferência de funcionário
app.post('/transferir', async (req, res) => {
  const data = req.body;

  try {
    const currentDate = new Date();
    const currentTimeStamp = currentDate.toISOString();
    const expirationTimeStamp = new Date(currentDate.getTime() + 60000).toISOString(); // 1 minuto depois
    const randomNonce = Buffer.from(Math.random().toString(36).substring(2, 15)).toString('base64');
    
    // Constrói o corpo da requisição SOAP com os dados do front-end
    const xmlBody = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns:ser="http://services.soc.age.com/">
    <soapenv:Header>
        <wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wsswssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-
        wss-wssecurity-utility-1.0.xsd">
            <wsu:Timestamp wsu:Id="TS-32E6B34377D7E4A58614607283662392">
                <wsu:Created>${currentTimeStamp}</wsu:Created>
                <wsu:Expires>${expirationTimeStamp}</wsu:Expires>
            </wsu:Timestamp>
            <wsse:UsernameToken wsu:Id="UsernameToken32E6B34377D7E4A58614607283662221">
                <wsse:Username>U228433</wsse:Username>
                <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis200401-wss-username-token-profile-1.0#PasswordDigest">95f47deeb271875d82f1f681dab1176fe8399e61</wsse:Password>
                <wsse:Nonce EncodingType="http://docs.oasisopen.org/wss/2004/01/oasis-200401-wss-soap-message-security1.0#Base64Binary">${randomNonce}</wsse:Nonce>
                <wsu:Created>xxxxxx</wsu:Created>
            </wsse:UsernameToken>
        </wsse:Security>
    </soapenv:Header>
    <soapenv:Body>
      <ser:transferirFuncionario>
        <transferencia>
          <cargoCod>${data.cargoCod}</cargoCod>
          <cargoCodRh></cargoCodRh>
          <cargoNome>${data.cargoNome}</cargoNome>
          <codEmpresa>${data.codEmpresa}</codEmpresa>
          <codEmpresaDestino>${data.codEmpresaDestino}</codEmpresaDestino>
          <codigoRhCargo></codigoRhCargo>
          <codigoRhSetor></codigoRhSetor>
          <codigoRhUnidade></codigoRhUnidade>
          <copiaFichaClinica>true</copiaFichaClinica>
          <copiaHistoricoLaboral>true</copiaHistoricoLaboral>
          <criarCargo>true</criarCargo>
          <criarFuncionario>true</criarFuncionario>
          <criarSetor>true</criarSetor>
          <criarUnidade>false</criarUnidade>
          <funcionarioChaveProcura>cpf</funcionarioChaveProcura>
          <funcionarioCod>${data.funcionarioCod}</funcionarioCod>
          <funcionarioCpf>${data.funcionarioCpf}</funcionarioCpf>
          <funcionarioDataNascimentoString>${data.funcionarioDataNascimentoString}</funcionarioDataNascimentoString>
          <funcionarioDestinoChaveProcura>cpf</funcionarioDestinoChaveProcura>
          <funcionarioDestinoCod></funcionarioDestinoCod>
          <funcionarioDestinoCpf>${data.funcionarioDestinoCpf}</funcionarioDestinoCpf>
          <funcionarioDestinoDataNascimentoString></funcionarioDestinoDataNascimentoString>
          <funcionarioDestinoMatricula></funcionarioDestinoMatricula>
          <funcionarioDestinoNome></funcionarioDestinoNome>
          <funcionarioMatricula>${data.funcionarioMatricula}</funcionarioMatricula>
          <funcionarioNome>${data.funcionarioNome}</funcionarioNome>
          <identificacaoVo>
            <chaveAcesso>95f47deeb271875d82f1f681dab1176fe8399e61</chaveAcesso>
            <codigoEmpresaPrincipal>235164</codigoEmpresaPrincipal>
            <codigoResponsavel>71507</codigoResponsavel>
            <codigoUsuario>3277194</codigoUsuario>
          </identificacaoVo>
          <migrarSomenteFicha>false</migrarSomenteFicha>
          <setorCod>${data.setorCod}</setorCod>
          <setorCodRh></setorCodRh>
          <setorNome>${data.setorNome}</setorNome>
          <tipoFichaCopia>
            <acidente>true</acidente>
            <admissional>true</admissional>
            <avaliacaoFisica>true</avaliacaoFisica>
            <checkup>true</checkup>
            <consulta>true</consulta>
            <consultaAssist>true</consultaAssist>
            <demissional>true</demissional>
            <enfermagem>true</enfermagem>
            <especial>true</especial>
            <licencaMedica>true</licencaMedica>
            <mudancaFuncao>true</mudancaFuncao>
            <periodico>true</periodico>
            <qualidadeVida>true</qualidadeVida>
            <retornoConsulta>true</retornoConsulta>
            <retornoTrabalho>true</retornoTrabalho>
            <terceiros>true</terceiros>
          </tipoFichaCopia>
          <unidadeCod></unidadeCod>
          <unidadeCodRh></unidadeCodRh>
          <unidadeNome>${data.unidadeNome}</unidadeNome>
          <funcionarioDataAdmissaoString>${data.funcionarioDataAdmissaoString}</funcionarioDataAdmissaoString>
          <funcionarioDestinoDataAdmissaoString></funcionarioDestinoDataAdmissaoString>
          <valorizarExamesNaoCobradoNoDestino></valorizarExamesNaoCobradoNoDestino>
          <copiaSocGed>true</copiaSocGed>
          <dataTransferencia>${new Date().toISOString()}</dataTransferencia>
          <esocial>true</esocial>
          <copiaCadastroMedico>false</copiaCadastroMedico>
          <copiaHistoricoVacinas>true</copiaHistoricoVacinas>
          <funcionarioDestinoMatriculaRh></funcionarioDestinoMatriculaRh>
        </transferencia>
      </ser:transferirFuncionario>
    </soapenv:Body>
    </soapenv:Envelope>`;

    const headers = {
      'Content-Type': 'text/xml;charset=UTF-8',
      'SOAPAction': 'http://services.soc.age.com/transferirFuncionario', // **Ajuste essa action de acordo com seu WSDL**
    };

    // Ajuste a URL do endpoint para a URL correta do seu serviço SOAP
    const endpointUrl = 'https://ws1.soc.com.br/WSSoc/FuncionarioModelo2Ws?wsdl';

    const response = await axios.post(endpointUrl, xmlBody, { headers });

    // Converte a resposta XML para JSON para melhor visualização
    xml2js.parseString(response.data, { explicitArray: false }, (err, result) => {
      if (err) {
        return res.status(500).send('Erro ao analisar a resposta XML.');
      }
      res.status(200).json(result);
    });

  } catch (error) {
    console.error('Erro ao chamar o serviço SOAP:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Erro ao conectar com o serviço SOAP', details: error.response ? error.response.data : error.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor Node.js rodando em http://localhost:${port}`);
});