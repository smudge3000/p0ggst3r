// PRIVATE synthetic fixtures. New contracts complement, never replace, tests/smoke.cjs.
() => {
 const results=[],check=(label,ok)=>results.push({group:'batch6',label,ok:!!ok}),q=s=>document.querySelector(s),text=()=>q('main').textContent,has=s=>text().includes(s);
 const reset=(date,extra={})=>{state={...cloneInitial(),date,level:25,...extra};rcClearSession();p1Tab='Free errands';personaIndexQuery='';personaIndexCoverage='all';personaIndexArcana='All';personaIndexLevel='All';go('Today');};
 const titles=books.filter(bookFirstStockConflict).map(b=>b[1]);
 reset('2011-05-19');go('Books & jobs');check('Disputed book titles not shown before earliest listed stock',titles.length===2&&titles.every(t=>!has(t)));
 reset('2011-05-20');go('Books & jobs');check('Earliest disputed stock displayed as conditional not confirmed',titles.every(has)&&has('First-stock date disputed')&&has('confirm actual stock'));
 check('Competing stock date outside seven days stays masked',has('a later date')&&!has('evidence list June 1'));
 reset('2011-05-25');go('Books & jobs');check('Competing date visible within seven days',has('evidence list June 1')&&has('Not two separate restocks'));
 reset('2011-06-01',{books:{[titles[0]]:'Owned'}});go('Books & jobs');check('Original collection key preserves owned status',bookStatus(titles[0])==='Owned'&&books.length===32&&titles.every(t=>books.filter(b=>b[1]===t).length===1));
 check('Owned disputed title excluded from shopping reminder',!bookStockReminder(state.date,true).includes(titles[0])&&bookStockReminder(state.date,true).includes(titles[1]));
 check('Disputed date reminder never shown for future day',bookStockReminder('2011-06-02')==='');
 reset('2011-08-28');check('Reached optional homework is metadata-only',has('OPTIONAL HOMEWORK')&&has('Metadata only')&&!q('[data-act=p14Prompt]')&&!has('platypus venom'));
 go('Answers');check('Answer finder DOM excludes protected homework wording',!has('platypus venom'));
 check('Global search has no protected homework answer hit',!p1Search('platypus venom').includes('platypus venom</b>'));
 reset('2011-06-10');go('Quick Reference');check('Stable cooking section exists without claiming an unindexed dated meal',has('Cooking today')&&has('No additional dated item or meal established'));
 reset('2011-04-11');go('Inventory');check('Unrecorded item quantities remain unknown',has('Unknown quantity')&&Object.keys(state.inventory).length===0);
 const el=q('input[data-field^="inventory."]');const field=el?.dataset.field;if(el){el.value='0';el.dispatchEvent(new Event('change',{bubbles:true}));}check('Explicit zero is a recorded quantity',!!field&&state.inventory[field.slice('inventory.'.length)]===0);
 reset('2011-06-10');go('Personas');personaTab='Index';render();check('Coverage distinguishes three profile categories',has('original structured profiles')&&has('recovered research profiles')&&has('summary-only ingredients'));
 const recovered=Object.values(personaFusionIngredientIndex).find(x=>!x.fullProfile&&rc2Profile(x.name)&&q('[data-act=personaIndexSelect][data-id="'+x.id+'"]'));if(recovered)q('[data-act=personaIndexSelect][data-id="'+recovered.id+'"]').click();check('Recovered entry opens a selected research profile, not summary-only',!!recovered&&!!q('[data-act=personaIndexSelect][data-id="'+recovered.id+'"][aria-pressed=true]')&&q('.persona-index-detail')?.textContent.includes('Recovered Golden research profile'));
 check('New quest provenance retains alternate date caveats', [25,32,38].every(id=>questPracticalGuidance[id].caveat.includes('AstraVoy')&&questPracticalGuidance[id].caveat.includes('platform unspecified')));
 check('Storage key unchanged',key==='inaba-log-v01');
 return results;
}
