
import type {NodeKind} from '../store/agentCanvasStore';

const items: {kind:NodeKind; title:string;desc:string}[]=[
    {kind:'input',title:'Input',desc:'用户输入 / 参数'},
    {kind:'llm',title:'LLM',desc:'调用大模型生成'},
    {kind:'tool',title:'Tool',desc:'外部工具/接口'},
    {kind:'output',title:'Output',desc:'最终输出展示'}
]
const NodePalette=()=>{
    return <div>
        <div style={{fontSize:12,color:'#666',marginBottom:8}}>
           拖一个节点到右侧画布
        </div>
        <div style={{display:"grid",gap:8}}>
            {items.map((it)=>(<div 
            key={it.kind}
            draggable
            onDragStart={(e)=>{
                e.dataTransfer.setData("application/agent-node-kind",it.kind);
                e.dataTransfer.effectAllowed="move";
            }}
            style={styles.card}
            >
              <div style={styles.title}>{it.title}</div>
              <div style={styles.desc}>{it.desc}</div>
            </div>))}
        </div>
    </div>
}

export default NodePalette

const styles:Record<string,React.CSSProperties>={
    card:{
        border:"1px solid #eaeaea",
        borderRadius:12,
        background:'#fff',
        padding:10,
        cursor:'grab',
        boxShadow:'0 4px 12px rgba(0,0,0,0.04)',
        userSelect:'none'
    },
    title:{fontWeight:700,fontSize:13,marginBottom:4},
    desc:{color:'#666',fontSize:12,lineHeight:1.3}
}