function mergeSort(a){if(a.length<=1)return[...a];const m=Math.floor(a.length/2),l=mergeSort(a.slice(0,m)),r=mergeSort(a.slice(m)),o=[];let i=0,j=0;while(i<l.length&&j<r.length)o.push(l[i]<=r[j]?l[i++]:r[j++]);return o.concat(l.slice(i),r.slice(j))}
function quickSort(a){if(a.length<=1)return[...a];const p=a[a.length-1],l=[],r=[];for(let i=0;i<a.length-1;i++)(a[i]<=p?l:r).push(a[i]);return[...quickSort(l),p,...quickSort(r)]}
module.exports={mergeSort,quickSort};
