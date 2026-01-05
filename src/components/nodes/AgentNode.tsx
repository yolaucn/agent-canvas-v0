import type { NodeProps} from 'reactflow';
import {Handle, Position} from 'reactflow';
import type { AgentNodeData } from '../../store/agentCanvasStore';

const kindBadge=(kind:AgentNodeData['kind'])=>{
    switch(kind){
        case "input":
            return "INPUT";
        case "llm":
            return "LLM";
        case 'tool':
            return "TOOL";
        case "output":
            return "OUTPUT";
    }
}

export default function AgentNode(props:NodeProps<AgentNodeData>){
  const {data,selected}=props;
  return (
    <div style={{
        ...styles.card,
        outline:selected?"2px solid #111":"1px solid #ddd"
    }}>
      <div style={styles.header}>
         <span style={styles.badge}>{kindBadge(data.kind)}</span>
         <span style={styles.title}>{data.title}</span>
      </div>

      <div style={styles.body}>
         <div style={styles.hint}>双击节点，在右侧编辑</div>
      </div>

      <Handle type="target" position={Position.Left} style={styles.handle} />
      <Handle type="source" position={Position.Right} style={styles.handle} />
    </div>
  )
}

const styles:Record<string,React.CSSProperties>={
    card:{
        width:220,
        borderRadius:14,
        background:"white",
        boxShadow:"0 6px 20px rgba(0,0,0,0.06)",
        padding:12,
        boxSizing:"border-box",
        fontFamily:"ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial"
    },
    header:{
        display:"flex",
        alignItems:"center",
        gap:8,
        marginBottom:10
    },
    badge:{
        fontSize:11,
        padding:"2px 8px",
        borderRadius:999,
        border:"1px solid #eee",
        background:"#f7f7f7"
    },
    title:{
        fontWeight:700,
        fontSize:14,
        flex:1,
        overflow:"hidden"
    },
    body:{
        fontSize:12,
        color:'#666',
        lineHeight:1.4
    },
    hint:{
        opacity:0.85
    },
    handle:{
        width:10,
        height:10,
        border:"2px solid #111",
        background:"#fff"
    }
}