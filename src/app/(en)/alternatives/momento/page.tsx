import { alternativeMetadata, AlternativePage, NOT_STATED } from "@/components/AlternativePage";
import { asset, PAGE_CT } from "@/lib/site.mjs";

export const metadata = alternativeMetadata("momento");

export default function Page() {
  return <AlternativePage slug="momento" ct={PAGE_CT.altMomento}
    lead="This page is for people who use Momento: Live Events, or are thinking about it, and mostly go to concerts. Shows is a private concert journal for iPhone. It keeps the setlist, your photos and your notes for each concert, with no ads and no account."
    facts={{
      price: "Free, with no in-app purchases listed. The Android app is listed with in-app purchases",
      account: "Yes, from our own use of it",
      ads: "None listed on its App Store or Google Play page",
      platforms: "iPhone and Android",
      setlists: "No, from our own use of it",
      photos: "Photos, yes. Adding your own videos not stated",
      importing: NOT_STATED,
      exporting: NOT_STATED,
      friends: "Tag friends, have a fan profile, see other fans’ photos and videos",
      upcoming: "Add games you are going to. Concerts not stated",
    }}>
    <h2>Where Momento is the better choice</h2>
    <ul>
      <li><strong>You go to games too.</strong> Momento keeps sports and concerts together. Its maker says it covers more than 800 sports leagues and over 3.5 million concert performances. Shows is only for concerts.</li>
      <li><strong>You don’t want to pay.</strong> Momento is free on iPhone, and its App Store page lists no in-app purchases. Shows needs Pro after the trial.</li>
      <li><strong>You use Android.</strong> Momento has an Android app. Shows is only on iPhone.</li>
      <li><strong>You have an older iPhone.</strong> Momento runs on iOS 16.4. Shows needs iOS 26.</li>
      <li><strong>You want to see other fans’ photos.</strong> Momento shows photos and videos from people who were at the same event, and you can tag the friends you went with.</li>
    </ul>

    <h2>Where Shows is different</h2>
    <p>We have used Momento ourselves. It asked us to make an account and it did not show setlists. Its pages do not say whether it has import or export.</p>
    <ul>
      <li><strong>It saves setlists.</strong> Pick the band and type the year, and Shows finds the concert. It saves the setlist when setlist.fm has one, and you can add songs yourself.</li>
      <li><strong>There is no public profile or feed.</strong> Other people see a concert only if you share it.</li>
      <li><strong>There is no account.</strong> Your concerts are saved on your iPhone and sync through your own iCloud.</li>
      <li><strong>You can export your journal.</strong> The backup is there whenever you want it, and it still works if you stop paying.</li>
      <li><strong>It imports a list.</strong> Shows reads concerts from Notes, a CSV spreadsheet or your setlist.fm account. It has no import from Momento. <a href={asset("/guides/import-a-concert-list/")}>How to import a concert list</a> shows how to write one.</li>
    </ul>
  </AlternativePage>;
}
