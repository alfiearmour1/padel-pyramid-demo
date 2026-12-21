import openpyxl,json,sys,datetime as dt
from zoneinfo import ZoneInfo
L=ZoneInfo('Europe/London')
wb=openpyxl.load_workbook(sys.argv[1],read_only=True,data_only=True)
rows=list(wb['Playtomic Bookings'].iter_rows(values_only=True));ix={k:i for i,k in enumerate(rows[0])}
ms=lambda d:int(d.replace(tzinfo=L).timestamp()*1000)
today=dt.datetime.now(L).replace(hour=0,minute=0,second=0,microsecond=0,tzinfo=None)
b=[]
for r in rows[1:]:
    s,e=r[ix['Start']],r[ix['End']]
    if not s or not e or r[ix['Cancelled']] or r[ix['Status']]=='CANCELED' or s<today:continue
    c=1 if str(r[ix['Court']]).endswith('1') else 2
    row=[c,ms(s),ms(e)]
    if r[ix['Booking Type']]=='OPEN_MATCH':row.append(int(r[ix['Participant Count']] or 0))
    b.append(row)
b.sort(key=lambda x:(x[1],x[0]))
sync=None
for r in wb['Sync Status'].iter_rows(values_only=True):
    if r and r[0]=='Last successful sync':sync=r[1]
json.dump({'asof':ms(sync) if sync else 0,'b':b},open(sys.argv[2],'w'),separators=(',',':'))
print(len(b),'bookings; last sync',sync)
