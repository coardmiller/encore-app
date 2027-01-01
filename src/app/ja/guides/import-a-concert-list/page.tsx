import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "import-a-concert-list");

export default function Page() {
  return <TranslatedGuide lang="ja" slug="import-a-concert-list" lead="1つのコンサートを1行にして、アーティスト、日付、会場、都市の順に書きます。日付は年から書きます。手間がかかるのは、何年も前に自分用に書いた行を直すところです。ここで使うメモは架空のものですが、書かれている8件のコンサートは実際に行われたものです。">
    <h2>1. コピーを作って始める</h2>
    <p>メモかスプレッドシートを複製して、コピーのほうを直します。元のメモには、一緒に行った人など、あとで必要になることが書かれています。例のメモは次のとおりです。</p>
    <ul>
      <li><code>radiohead lolla 08</code></li>
      <li><code>arcade fire msg, 2nd night, 2010</code></li>
      <li><code>Wilco riviera 2014? w/ Dana</code></li>
      <li><code>PJ wrigley 8/29/24</code></li>
      <li><code>chappell roan lolla thurs 2024</code></li>
      <li><code>Rush UC 7/16/26</code></li>
      <li><code>wilco thalia hall dec 7</code></li>
      <li><code>Interpol + Modest Mouse, Aragon 12/9/26</code></li>
    </ul>
    <p>書いた本人なら全部読めます。アプリには、PJがPearl Jamで、UCがUnited Centerだということも、「dec 7」（12月7日）が何年なのかもわかりません。</p>

    <h2>2. すべての行を同じ形に書き直す</h2>
    <p>アーティスト、日付、会場、都市の順に、半角のコンマで区切って書きます。</p>
    <ul>
      <li><code>Radiohead, 2008-08-01, Grant Park, Chicago</code></li>
      <li><code>Arcade Fire, 2010-08-05, Madison Square Garden, New York</code></li>
      <li><code>Wilco, December 2014, Riviera Theatre, Chicago</code></li>
      <li><code>Pearl Jam, 2024-08-29, Wrigley Field, Chicago</code></li>
      <li><code>Chappell Roan, 2024-08-01, Grant Park, Chicago</code></li>
      <li><code>Rush, 2026-07-16, United Center, Chicago</code></li>
      <li><code>Wilco, 2026-12-07, Thalia Hall, Chicago</code></li>
      <li><code>Interpol, 2026-12-09, Aragon Ballroom, Chicago</code></li>
    </ul>
    <p>直したところと、その理由です。</p>
    <ul>
      <li><strong>略称を正式な名前にしました。</strong>検索はアーティスト名で行われるので、「PJ」では別のアーティストが出るか、何も見つかりません。</li>
      <li><strong>すべての日付に年を入れました。</strong>「dec 7」で通じたのは、書いた週だけです。</li>
      <li><strong>日付を年から書きました。</strong>7/8/24は、アメリカでは7月8日、ヨーロッパの多くの国では8月7日です。2024-07-08なら誰が見ても同じ日で、並べ替えても正しい順になります。</li>
      <li><strong>フェスは出演者名と公園名にしました。</strong>Lollapaloozaの2行は、どちらもアーティスト名で、会場をGrant Parkにして保存します。5組観たなら5行になります。</li>
      <li><strong>共演の公演は1組のアーティスト名で保存します。</strong>Modest Mouseはメモに残すか、両方のセットリストが欲しければ、もう1行追加します。</li>
      <li><strong>ひとことメモは外しました。</strong>「w/ Dana」（Danaと一緒）は元のメモに残っているので、コンサートがアプリに入ってから追加できます。</li>
    </ul>

    <h2>3. 抜けている日付を調べる</h2>
    <p>このうち2件は、メモの手がかりから日付がわかります。Arcade FireがMadison Square Gardenで演奏したのは2010年8月4日と5日なので、2日目は8月5日です。2024年のLollapaloozaは8月1日の木曜日に始まったので、「thurs」（木曜日）はその日です。</p>
    <p>Wilcoの行は、メモだけではわかりません。Wilcoは2014年12月に、Rivieraで5日、6日、8日、9日、11日、12日の6回演奏しています。<a href={asset(localHref("ja", "guides/find-an-old-concert/"))}>何年も前のコンサートの日付とセットリストを調べる方法</a>を使って、写真かチケットのメールを探します。</p>
    <p>何も見つからなければ、わかっていることだけを書きます。<code>December 2014</code>、または<code>2014</code>だけでかまいません。空欄を埋めるために12月1日や1月1日と書くのは避けます。1年後には本当の日付に見えてしまい、セットリストの検索でも、演奏していない日を探すことになります。</p>

    <h2>4. リストがスプレッドシートにあるとき</h2>
    <p>最初の行を列の名前にして、その下に1行1件でコンサートを並べます。列の名前は<code>artist, date, venue, city, country, notes</code>です。1つの列に「Wrigley Field, Chicago」と入っていたら、2つの列に分けます。CSVファイルには1つのシートしか入らないので、年ごとにシートを分けている場合は1つにまとめます。</p>
    <p>次に、CSVで書き出します。</p>
    <ul>
      <li><strong>Numbers：</strong>「ファイル」›「書き出す」（Export To）›「CSV」の順に選びます。</li>
      <li><strong>Excel：</strong>「ファイル」›「名前を付けて保存」（Save As）の順に選び、「CSV UTF-8」を選びます。普通のCSVを選ぶと、Sigur Rósのようにアクセント記号の付いた名前が文字化けすることがあります。</li>
      <li><strong>Googleスプレッドシート：</strong>「ファイル」›「ダウンロード」›「カンマ区切り形式」（Comma Separated Values）の順に選びます。</li>
    </ul>
    <p>うまくいかない原因は、たいてい日付です。どう入力しても、スプレッドシートは日付を8/29/2024の形で書き出すことがよくあります。ExcelかGoogleスプレッドシートでは、列を1つ追加して<code>=TEXT(B2,&quot;yyyy-mm-dd&quot;)</code>と入力し、下までコピーします。B2は最初の日付のセルです。その列をコピーして、元の日付の上に値だけを貼り付けます。この数式は年月日が揃った日付用なので、2014-12のような途中までの日付は、そのあとで、書式を書式なしテキストにしたセルに手で入力します。</p>
    <p>できあがったCSVをテキストエディタで開き、何行か読みます。そこで日付が年から始まっていれば、正しく書き出されています。</p>

    <h2>5. Showsに読み込む</h2>
    <p>Showsで「設定」›「コンサートを読み込む」の順に開き、リストのある場所を選びます。</p>
    <ul>
      <li><strong>メモ：</strong>行をペーストして「コンサートを探す」をタップします。コンマはなくてもかまいません。「5/3/94 Nirvana @ Roseland Ballroom」のような書き方も読み取れます。</li>
      <li><strong>スプレッドシート：</strong>CSVファイルを選びます。アーティストと日付の列は必要ですが、日付は空欄でもかまいません。日付は2024-08-29、29.08.2024、2024-08、2024のいずれかの形にします。短い表で日付の書き方が違う場合は、セルをコピーして「メモ」のほうにペーストします。</li>
      <li><strong>setlist.fm：</strong>ユーザ名を入力すると、「I was there」（行きました）を付けたコンサートがすべて読み込まれます。</li>
    </ul>
    <p>この時点では、まだ何も保存されていません。例のリストでは、7件が「準備完了」に、1件が「確認が必要です」に表示されます。</p>
    <ol>
      <li><strong>「準備完了」を読む。</strong>1件ずつアーティスト、日付、会場を確かめ、間違っているものは選択を外します。ペーストした行に正確な日付があって会場がない場合は、Showsがsetlist.fmで会場を調べます。</li>
      <li><strong>「確認が必要です」を開く。</strong>正確な日付がない行と、読み取れなかった行が入っています。Wilcoの行では、2014年のRivieraでのコンサートが検索されます。自分が行った日を選ぶか、「このまま追加」をタップして日付を2014年12月のまま残します。Showsが代わりに選ぶことはありません。</li>
      <li><strong>ラベルを確かめる。</strong>「Showsに追加済みの可能性」は、同じアーティストのコンサートがすでにあり、同じものかもしれないという意味です。このコンサートは、最初は選択が外れています。</li>
      <li><strong>「追加」をタップする。</strong>選択したコンサートがまとめて追加されます。アプリを使うにはShows Proが必要です。</li>
    </ol>
    <p>読み込まれるのはコンサートの詳細で、写真とセットリストは含まれません。正確な日付のあるコンサートを開くと、Showsがセットリストを探します。</p>

    <h2>6. 結果を確かめる</h2>
    <p>アプリのコンサートの数と、書き直したリストの行数を比べます。合わないときは、まず飛ばした行と重複を確かめます。次に、いちばん古いコンサート、いちばん新しいコンサート、その間の1件を開いて、元のメモと見比べます。</p>
    <p>元のメモは取っておきます。Danaの名前が残っているのは、そちらだけです。一緒に行った人やひとことメモは、時間のあるときに、よく覚えているコンサートから順に追加します。何を書いておくとよいかは、<a href={asset(localHref("ja", "guides/keep-track-of-concerts/"))}>行ったコンサートを記録する方法</a>で説明しています。</p>
  </TranslatedGuide>;
}
