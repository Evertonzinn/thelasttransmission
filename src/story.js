export const initial=()=>({first:false,attempt:false,urban:false,weather:false,second:false,third:false,entered:false,silenced:false,blocked:false,power:false,unlocked:false,tablet:false,logged:false,retry:false,meteor:false,finished:false});
export const lines={
first:`Emergencista — Central, aqui é o setor de emergência do hospital. Estou entrando em contato novamente sobre as falhas nos equipamentos.
Emergencista — Tivemos outra interrupção no suporte respiratório. O painel indica que está tudo funcionando normalmente, mas não está.
Emergencista — Preciso que encaminhem essa ocorrência com urgência. Não podemos continuar trabalhando nessas condições.
[Interferência.]`,
second:`Emergencista — Central, as falhas continuam. Já encaminhamos os registros. Os equipamentos voltam a funcionar, mas as interrupções estão acontecendo com mais frequência.
Emergencista — Precisamos de uma resposta. Não podemos esperar mais.`,
third:`Emergencista — Central, vocês conseguem me ouvir? Já encaminhei três solicitações desde ontem. Perdemos mais um paciente esta manhã.
Emergencista — Os equipamentos voltam a funcionar como se nada tivesse acontecido. Eu preciso de uma resposta.
Protagonista — Alô? Você consegue me ouvir?
Emergencista — Sim. Quem está falando? É da equipe técnica?
Protagonista — Não. Estou na torre de transmissão. Estou procurando outras pessoas. Você está no hospital?
Emergencista — Estou. Por quê?
Protagonista — Tem mais alguém aí com você?
Emergencista — Como assim? O hospital está cheio. Quem é você?
[O sinal se perde.]`,
urban:'Registros de serviços urbanos: interrupções recorrentes, instabilidade de equipamentos e painéis sem indicação de falhas.',
weather:'Registros meteorológicos: ondas de calor, alterações nas chuvas e anomalias. Previsões: possibilidade de eventos mais severos, incluindo uma supertempestade.',
blocked:'SETOR DE EMERGÊNCIA\nSistema de abertura automática indisponível.\nLiberação remota necessária.\nTerminal responsável: Central de Controle Hospitalar — C01.\nFALHA DE COMUNICAÇÃO.',
floorplan:'NORTE — Emergência / posto de enfermagem\nCORREDOR CENTRAL — acesso bloqueado\nOESTE — Central C01 / manutenção\nLESTE — internação / consultórios\nSUL — recepção principal\nLATERAL OESTE — ambulâncias',
tablet:'Solicitação de suporte • PENDENTE\nDestinatário: Central de Comunicação\nOcorrência: interrupção no suporte respiratório.\nData: anterior ao colapso.\nO relato coincide com a transmissão que acabei de ouvir.',
meteor:`Meteorologista — As alterações que estamos observando já ultrapassaram as previsões anteriores. Os modelos indicavam uma estabilização, mas os registros das últimas semanas mostram exatamente o contrário.
Meteorologista — Precisamos considerar a possibilidade de eventos climáticos mais severos. Não podemos continuar tratando essas ocorrências como casos isolados.`
};
const rules={first:()=>true,attempt:s=>s.first,urban:s=>s.attempt,weather:s=>s.attempt,second:s=>s.urban&&s.weather,third:s=>s.second,enter:s=>s.third,silence:s=>s.entered,blocked:s=>s.entered,power:s=>s.entered,unlock:s=>s.power,tablet:s=>s.unlocked,log:s=>s.tablet,retry:s=>s.logged,meteor:s=>s.retry,compare:s=>s.meteor};
export function transition(s,e){if(!rules[e]||!rules[e](s))return s;const key={enter:'entered',silence:'silenced',unlock:'unlocked',log:'logged',compare:'finished'}[e]||e;return {...s,[key]:true};}
export function objective(s,level='ground'){if(s.finished)return 'Parte 1 concluída';if(!s.first)return level==='cabin'?'Investigue o zumbido':'Explore a cidade e procure sinais de vida';if(!s.attempt)return 'Tente responder à transmissão';if(!s.urban||!s.weather)return 'Investigue os registros da torre';if(!s.third)return 'Escute a transmissão';if(!s.entered)return 'Encontre o hospital e procure pessoas';if(!s.unlocked)return 'Explore o hospital e procure pessoas';if(!s.tablet)return 'Investigue o setor de emergência';if(!s.logged)return 'Retorne à torre e registre a descoberta';if(!s.retry)return 'Tente a frequência 92.3';if(!s.meteor)return 'Busque outro sinal';return 'Compare a transmissão com os documentos climáticos';}
export function journal(s){return [s.attempt?'92.3 MHz — setor de emergência relata falhas. Tentei responder, sem retorno.':'Nenhuma transmissão anotada.',s.urban?lines.urban:'',s.weather?lines.weather:'',s.third?'A emergencista afirmou que o hospital está cheio.':'',s.blocked?'A porta da emergência exige liberação remota da Central C01.':'',s.logged?lines.tablet:'',s.meteor?lines.meteor:''].filter(Boolean).join('\n\n');}
