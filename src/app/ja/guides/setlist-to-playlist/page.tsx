import { guideMetadata, TranslatedGuide } from "@/components/TranslatedPages";
import { localHref } from "@/lib/i18n/index.mjs";
import { asset } from "@/lib/site.mjs";

export const metadata = guideMetadata("ja", "setlist-to-playlist");

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} rel="noopener">{children}</a>;

export default function Page() {
  return <TranslatedGuide lang="ja" slug="setlist-to-playlist" lead="setlist.fmでコンサートを見つけ、Apple MusicかSpotifyの新しいプレイリストに、演奏された順に曲を追加します。ここでは、2025年11月11日にピッツバーグのPPG Paints Arenaで行われた、Paul McCartneyの35曲のコンサートを例に説明します。">
    <h2>1. 正しいセットリストを開く</h2>
    <p>setlist.fmで<code>Paul McCartney 2025 Pittsburgh</code>を検索します。11月11日のページは2つあります。1つはツアー名が「VIP soundchecks with ticketed audience」（VIPチケットの観客を入れたサウンドチェック）で、サウンドチェックで演奏した曲が載っています。コンサートのほうは<Out href="https://www.setlist.fm/setlist/paul-mccartney/2025/ppg-paints-arena-pittsburgh-pa-63456a53.html">Got Back</Out>と書かれたページで、最初の曲はHelp!、最後の曲はThe Endです。</p>
    <p>どの日、どのページが自分のコンサートかはっきりしない場合は、先に<a href={asset(localHref("ja", "guides/find-a-concert-setlist/"))}>行ったコンサートのセットリストを見つける方法</a>を見てください。</p>
    <p>setlist.fmには、プレイリストを作る機能がありません。ヘルプページにもFAQにも記載がなく、2024年7月には管理者の1人が、この機能は<Out href="https://www.setlist.fm/forum/setlistfm/feature-ideas/enable-setlists-to-become-playlists-73d70ac5">公式にはまだない</Out>と書いています。setlist.fmのリンクからプレイリストを作るツールを、ほかの人が公開しています。使う場合は、結果をページと見比べてください。どの録音が欲しいのかを、ツールが推測で選ぶためです。</p>

    <h2>2. アーティストが公開したものがないか見る</h2>
    <p>アーティストは、自分の<Out href="https://artists.apple.com/support/5466-promote-shows-set-lists">Set List</Out>（セットリスト）プレイリストをApple Musicで公開できます。Apple Musicのアーティストのページに表示されます。Paul McCartneyには、33曲入りの<Out href="https://music.apple.com/us/playlist/paul-mccartneys-got-back-2025-tour-set-list/pl.0d52c48e9b364c68b7e86d26fcaecf10">2025年のツアーのもの</Out>があります。</p>
    <p>これはツアー全体のものなので、自分が行った日の曲と見比べます。2026年12月の時点では、ピッツバーグとの違いが3か所ありました。</p>
    <div className="table-wrap"><table className="wide">
      <thead><tr><th>ピッツバーグ（setlist.fm）</th><th>Apple Musicのプレイリスト</th><th>直すこと</th></tr></thead>
      <tbody>
        <tr><th>Drive My Car、Letting Goの順</th><td>Letting Go、Drive My Carの順</td><td>順番を入れ替える</td></tr>
        <tr><th>Sgt. Pepper’s (Reprise)</th><td>アルバムの1曲目のタイトル曲</td><td>Repriseに差し替える</td></tr>
        <tr><th>Golden Slumbers、Carry That Weight、The End</th><td>Golden Slumbersで終わっている</td><td>最後の2曲を追加する</td></tr>
      </tbody>
    </table></div>
    <p>変更する前に、自分用のコピーを作ります。手順3のようにプレイリストを作成してから、アーティストのプレイリストを長押しし、「プレイリストに追加」（Add to a Playlist）をタップして自分のプレイリストを選びます。残しておくのにも、コピーのほうが安全です。アーティストがSet Listを削除すると、Appleがリスナーのライブラリからも削除するためです。</p>

    <h2>3. Apple Musicで作る</h2>
    <p>iOS 27のiPhoneでの<Out href="https://support.apple.com/guide/iphone/create-edit-and-delete-playlists-iph21addc265/ios">Appleの手順</Out>です。Apple Musicのカタログから曲を追加するには、<Out href="https://support.apple.com/en-us/118288">サブスクリプションが必要</Out>です。</p>
    <ol>
      <li>「ミュージック」アプリで「プレイリスト」をタップし、「新規プレイリスト」ボタンをタップして、「新規プレイリストを作成」をタップします。</li>
      <li>日付を入れたタイトルを入力します：<code>Paul McCartney, Pittsburgh, 2025-11-11</code></li>
      <li>「完了」ボタンをタップし、「ミュージックを追加」（Add Music）をタップします。</li>
      <li>最初の曲のHelp!を検索し、「追加」ボタンをタップします。セットリストの順に、下まで進めます。</li>
      <li>あとで順番を直すには、プレイリストをタップし、「その他」ボタン、「編集」の順にタップします。曲の横の「並べ替え」ボタンをドラッグします。</li>
    </ol>
    <p>これだけ曲が多いと、Macのほうが楽です。「ミュージック」アプリで「ファイル」›「新規」›「プレイリスト」の順に選び、曲をドラッグして入れます。</p>

    <h2>4. Spotifyで作る</h2>
    <p>スマートフォンでは、<Out href="https://support.spotify.com/us/article/create-playlists/">Spotifyの手順</Out>に沿って作ります。</p>
    <ol>
      <li>「Create」（作成）をタップし、「Playlist」（プレイリスト）を選んで名前を付け、「Create」をタップします。</li>
      <li>「Add to this playlist」（このプレイリストに追加）をタップし、1曲ずつ検索します。</li>
    </ol>
    <p>曲は演奏された順に追加します。スマートフォンで曲をドラッグして並べ替えられるのは、Premiumの会員だけです。パソコンでのドラッグについては、Spotifyの説明にそうした制限は書かれていません。</p>
    <p>よくある曲名のときは、<Out href="https://support.spotify.com/us/article/search/">Spotifyの検索タグ</Out>で絞り込みます。</p>
    <p><code>track:help artist:beatles</code></p>
    <p>無料アカウントの場合、できあがったプレイリストはスマートフォンでは順番どおりに再生されません。Spotifyによると、無料アカウントでは<Out href="https://support.spotify.com/us/article/shuffle-play/">スマートシャッフル（Smart Shuffle）が常にオン</Out>で、順番が混ざり、おすすめの曲も加わります。Premiumなら、シャッフルのアイコンを、オフになるまでタップします。</p>

    <h2>5. つまずきやすい曲</h2>
    <ul>
      <li><strong>別の名義の曲。</strong>setlist.fmでは、元のアーティストが括弧の中に書かれています。このコンサートの曲はほとんどが「The Beatles song」（The Beatlesの曲）か「Wings song」（Wingsの曲）となっているので、Paul McCartneyの名前で検索すると見つからないことがあります。In Spite of All the Dangerは、The Quarrymenの曲として載っています。</li>
      <li><strong>カバー。</strong>同じ括弧の中を見れば、誰の曲かわかります。まず、コンサートで観たアーティスト自身の録音を探します。なければ、元の曲を追加します。</li>
      <li><strong>メドレー。</strong>Golden Slumbers、Carry That Weight、The Endは、Abbey Roadではつながって聞こえますが、3つの別々のトラックです。3曲とも順番に追加します。Apple Musicでは、曲と曲が独自のつなぎ方で混ざらないように、「設定」›「アプリ」›「ミュージック」の順に開いて「<Out href="https://support.apple.com/en-us/105067">曲のトランジション</Out>」をオフにします。Spotifyでは、「設定とプライバシー」（Settings and privacy）›「再生」（Playback）の順に開き、「ギャップレス再生」（Gapless playback）をオンにします。</li>
      <li><strong>曲の一部だけの演奏。</strong>Let Me Roll Itの最後に、The Jimi Hendrix ExperienceのFoxy Ladyの一部が演奏されました。ページでは注記になっているので、別のトラックとして追加する必要はありません。ページのいちばん上のIntroも省きます。36行あるのに35曲になるのは、このためです。</li>
      <li><strong>1つの曲にいくつものバージョンがある。</strong>たとえばApple Musicには、Carry That Weightのリマスター版と2019年ミックスがあります。どちらでもかまいません。追加する前に、タイトルに「Take 3」や「Live」のような言葉が入っていないか確かめます。</li>
      <li><strong>未発表曲。</strong>ピッツバーグでは1曲もありませんでした。自分が行ったコンサートにあった場合、追加できる公式の音源はまだありません。曲名と何曲目だったかをメモに書いておき、そのアーティストの次のアルバムが出たらもう一度探します。</li>
    </ul>

    <h2>6. ライブ版とスタジオ版のどちらにするか</h2>
    <p>スタジオ版のほうが見つけやすく、ほとんどの曲が揃います。コンサートに近いものが欲しければ、曲名に「live」を付けて検索します。Apple Musicにある、2009年にCiti Fieldで録音されたPaul McCartneyの<em>Good Evening New York City</em>には、このコンサートの曲のライブ版がたくさん入っています。Drive My Car、Got to Get You Into My Life、Let Me Roll It、Blackbird、Jet、Band on the Run、Let It Be、Live and Let Die、Hey Judeなどです。</p>
    <p>これは別の日の、別の観客の前での演奏です。自分が行ったコンサートの音源は、アーティストが録音を発売していなければ手に入りません。また、ライブ版とスタジオ版を混ぜると、拍手が入ったり消えたりします。気になる場合は、プレイリストを2つに分けます。</p>

    <h2>7. 確かめて残す</h2>
    <p>曲数をセットリストと比べます。ピッツバーグなら35曲です。次に、両方のリストを上から順に一度見比べます。手順2の3か所の違いのうち2か所はアンコールにあったので、アンコールは特によく見ます。</p>
    <p>Showsでは、setlist.fmにセットリストがあれば、コンサートと一緒に保存されます。曲はApple Musicで再生するか、Spotifyで探せます。Apple Musicでの再生には、Apple Musicのサブスクリプションが別途必要です。</p>
  </TranslatedGuide>;
}
